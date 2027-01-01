import { lazy, Suspense, useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { Container, Footer, RoadLoader, Shell, SideNav, SkipLink, TopNav } from "@/design-system";
import { latestBuild } from "@/lib/projects";
import { profileLinks } from "@/lib/social";
import { subscribe } from "@/lib/subscribe";
import Index from "./pages/Index";

// The homepage ships in the main bundle; every other page loads on demand.
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const Newsletter = lazy(() => import("./pages/Newsletter"));
const Projects = lazy(() => import("./pages/Projects"));
const Tools = lazy(() => import("./pages/Tools"));
const Reads = lazy(() => import("./pages/Reads"));
const Social = lazy(() => import("./pages/Social"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

/** Holds the page height while a lazily loaded page arrives (usually a few ms). */
const PageFallback = () => (
  <div style={{ minHeight: "100vh", paddingBlock: "var(--space-12)" }}>
    <Container><RoadLoader /></Container>
  </div>
);

/**
 * The design system draws plain <a href> links. This turns a plain click on one
 * of this site's own pages into a client-side move, and leaves everything else
 * (new tabs, modified clicks, other sites, files, #links) to the browser.
 */
function useSiteLinks() {
  const navigate = useNavigate();
  return (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
    const to = new URL(link.href);
    if (to.origin !== window.location.origin || /\.\w+$/.test(to.pathname)) return;
    if (to.hash && to.pathname === window.location.pathname) return;
    e.preventDefault();
    navigate(to.pathname + to.search + to.hash);
  };
}

/** A new page starts at the top, with keyboard and screen reader focus on its content. Back and forward keep their place. */
function useFreshPage() {
  const { pathname } = useLocation();
  const how = useNavigationType();
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    if (how === "POP") return;
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, how]);
}

const footerLinks = profileLinks.map(({ label, url }) => ({ label, href: url }));
const nowBuilding = latestBuild && { name: latestBuild.name, href: "/projects" };

function Frame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const onClick = useSiteLinks();
  useFreshPage();
  const current = pathname.replace(/(.)\/+$/, "$1");
  return (
    <div onClick={onClick}>
      <SkipLink />
      <Shell
        nav={
          <>
            <SideNav current={current} latestBuild={nowBuilding} />
            <TopNav current={current} latestBuild={nowBuilding} />
          </>
        }
        footer={
          <Footer
            key={pathname}
            links={footerLinks}
            onSignup={subscribe("footer")}
            // These two have their own form just above the footer.
            signup={current !== "/" && current !== "/newsletter"}
            // Every other page ends on a dark plate or the next-exit road.
            startsDark={current !== "/newsletter"}
          />
        }
      >
        {children}
      </Shell>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Frame>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/reads" element={<Reads />} />
            <Route path="/social" element={<Social />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Frame>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
