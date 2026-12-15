import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  BookOpen,
  FlaskConical,
  Wrench,
  BookMarked,
  User,
  Mail,
  Menu,
  X,
} from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/blog", label: "Blog", icon: BookOpen },
  { to: "/labs", label: "Labs", icon: FlaskConical },
  { to: "/tools", label: "Tools", icon: Wrench },
  { to: "/reads", label: "Good Reads", icon: BookMarked },
  { to: "/about", label: "About", icon: User },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  return (
    <nav className="flex flex-col gap-1">
      {links.map((link) => {
        const Icon = link.icon;
        const active =
          link.to === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(link.to);
        return (
          <Link
            key={link.to}
            to={link.to}
            onClick={onNavigate}
            className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
              active
                ? "bg-primary/10 text-primary"
                : "text-secondary-text hover:bg-card hover:text-foreground"
            }`}
          >
            <Icon
              size={18}
              className={active ? "text-primary" : "text-muted-text group-hover:text-foreground"}
            />
            <span className="font-medium">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur md:hidden">
        <Link to="/" className="font-mono text-sm font-bold text-foreground">
          {">"} supereye<span className="text-primary">see</span>
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-secondary-text hover:bg-card hover:text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="absolute left-0 top-14 h-[calc(100%-3.5rem)] w-64 border-r border-border bg-background p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <NavItems onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col justify-between border-r border-border bg-background px-4 py-6 md:flex">
        <div>
          <Link to="/" className="mb-8 flex items-center gap-2 px-3 font-mono text-[15px] font-bold text-foreground">
            {">"} supereye<span className="text-primary">see</span>
          </Link>
          <NavItems />
        </div>

        <div className="space-y-3">
          <Link
            to="/newsletter"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail size={16} />
            Subscribe
          </Link>
          <p className="px-3 font-mono text-[10px] text-muted-text">
            Super Eye See (IC) © {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  );
}
