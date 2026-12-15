import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import SEOHead from "@/components/SEOHead";
import PageHeader from "@/components/PageHeader";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEOHead title="404 — Super Eye See (IC)" description="This page doesn't exist yet." />
      <PageHeader kicker="error 404" title="Route not found" intro="This page doesn't exist yet. Maybe it will soon.">
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-signal-green-light px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-terminal-black shadow-[3px_3px_0_0_hsl(var(--signal-green-deep))]"
        >
          {">"} cd /home
        </Link>
      </PageHeader>
      <div className="min-h-[20vh]" />
    </>
  );
};

export default NotFound;
