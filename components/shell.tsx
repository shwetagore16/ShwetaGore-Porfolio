"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  FlaskConical,
  Layers3,
  BookOpen,
  UserRound,
  Trophy,
  GitFork,
  Mail,
  FileUser,
  SquareTerminal,
  Search,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  PanelLeft,
  ChevronRight,
  Check,
  ArrowUp,
  CodeXml,
  MapPin,
} from "lucide-react";
import { pages } from "@/lib/content";
const Terminal = dynamic(
  () => import("./terminal").then((module) => module.Terminal),
  {
    loading: () => (
      <p className="terminal-body" role="status">
        Opening terminal…
      </p>
    ),
  },
);

const icons = [
  LayoutDashboard,
  FolderKanban,
  FlaskConical,
  Layers3,
  BookOpen,
  UserRound,
  Trophy,
  GitFork,
  Mail,
  FileUser,
];
type DialogKind = "search" | "terminal" | "menu" | "theme" | null;
type Theme = "light" | "dark" | "system";
type SearchEntry = { title: string; href: string; kind: string };

function Sidebar({
  pathname,
  open,
  close,
}: {
  pathname: string;
  open: (kind: DialogKind) => void;
  close: () => void;
}) {
  return (
    <>
      <Link prefetch={false} href="/" className="identity" onClick={close}>
        <span className="monogram" aria-hidden="true">
          sg<span>.</span>
        </span>
        <span>
          <strong>Shweta Gore</strong>
          <small>Engineering portfolio</small>
        </span>
      </Link>
      <nav aria-label="Portfolio navigation" className="side-nav">
        {["Workspace", "Profile"].map((group) => (
          <div className="nav-group" key={group}>
            <span className="nav-label">{group}</span>
            {pages.map((p, i) => {
              if (p.group !== group || p.href === "/quick-view") return null;
              const Icon = icons[i];
              const active =
                p.href === "/" ? pathname === "/" : pathname.startsWith(p.href);
              return (
                <Link
                  prefetch={false}
                  key={p.href}
                  href={p.href}
                  className={"nav-link" + (active ? " active" : "")}
                  aria-current={active ? "page" : undefined}
                  onClick={close}
                >
                  <Icon size={17} aria-hidden />
                  {p.title}
                  {active && <i className="active-dot" />}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="sidebar-base">
        <Link
          prefetch={false}
          href="/quick-view"
          aria-current={pathname === "/quick-view" ? "page" : undefined}
          className="recruiter-link"
          onClick={close}
        >
          <FileUser size={16} /> Recruiter view
        </Link>
        <button className="terminal-trigger" onClick={() => open("terminal")}>
          <SquareTerminal size={17} /> Open terminal <span>_</span>
        </button>
        <div className="side-location">
          <MapPin size={13} />
          Pune, India
        </div>
      </div>
    </>
  );
}

export function Shell({
  children,
  results,
}: {
  children: React.ReactNode;
  results: SearchEntry[];
}) {
  const pathname = usePathname();
  const [kind, setKind] = useState<DialogKind>(null);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme>("light");
  const [showTop, setShowTop] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const close = () => setKind(null);
  const open = (k: DialogKind) => {
    setQuery("");
    setKind(k);
  };
  useEffect(() => {
    const preference = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let value: Theme = "light";
      try {
        const stored = localStorage.getItem("sg-theme");
        if (stored === "system" || stored === "dark") value = stored;
      } catch {}
      setTheme(value);
      document.documentElement.setAttribute(
        "data-theme",
        value === "system" ? (preference.matches ? "dark" : "light") : value,
      );
    }
    sync();
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    const keys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuery("");
        setKind((k) => (k === "search" ? null : "search"));
      }
    };
    const scroll = () => setShowTop(window.scrollY > 550);
    window.addEventListener("keydown", keys);
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (kind) {
      if (!el.open) el.showModal();
      document.body.classList.add("modal-open");
      if (kind === "search") search.current?.focus();
      if (kind === "terminal") el.querySelector("input")?.focus();
    } else {
      el.close();
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [kind]);
  function chooseTheme(value: Theme) {
    setTheme(value);
    try {
      localStorage.setItem("sg-theme", value);
    } catch {}
    document.documentElement.setAttribute(
      "data-theme",
      value === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : value,
    );
    close();
  }
  const current = pages.find(
    (p) => p.href !== "/" && pathname.startsWith(p.href),
  );
  const filtered = results.filter((r) =>
    (r.title + " " + r.kind).toLowerCase().includes(query.toLowerCase().trim()),
  );
  const detail = pathname.startsWith("/projects/")
    ? results.find((p) => p.href === pathname)
    : undefined;
  const title =
    kind === "search"
      ? "Search portfolio"
      : kind === "theme"
        ? "Appearance"
        : kind === "menu"
          ? "Navigation"
          : "Portfolio terminal";
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <aside className="sidebar">
        <Sidebar pathname={pathname} open={open} close={close} />
      </aside>
      <div className="workspace">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            aria-label="Open navigation"
            onClick={() => open("menu")}
          >
            <Menu size={20} />
          </button>
          <div className="crumb">
            <PanelLeft size={16} />
            <span>Workspace</span>
            <span className="slash">/</span>
            <strong>
              {current?.title || (pathname === "/" ? "Overview" : "Page")}
            </strong>
            {detail && (
              <>
                <span className="slash">/</span>
                <strong className="detail-crumb">{detail.title}</strong>
              </>
            )}
          </div>
          <div className="top-actions">
            <button
              className="search-trigger"
              aria-keyshortcuts="Control+k Meta+k"
              onClick={() => open("search")}
            >
              <Search size={15} aria-hidden="true" />
              <span>Search portfolio</span>
              <kbd>Ctrl K</kbd>
            </button>
            <span className="top-divider" />
            <button
              className="icon-btn"
              onClick={() => open("theme")}
              aria-label="Choose color theme"
            >
              {theme === "dark" ? (
                <Moon size={18} />
              ) : theme === "system" ? (
                <Monitor size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} key={pathname}>
          {children}
        </main>
        <footer className="footer">
          <span>
            <CodeXml size={15} /> Shweta Gore
          </span>
          <Link prefetch={false} href="/quick-view">
            Recruiter quick view
          </Link>
          <a href="#main-content">Back to top</a>
        </footer>
      </div>
      {showTop && (
        <button
          className="back-top icon-btn"
          aria-label="Back to top"
          onClick={() => {
            document
              .getElementById("main-content")
              ?.focus({ preventScroll: true });
            window.scrollTo(0, 0);
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}
      <dialog
        ref={dialog}
        className={"dialog " + (kind || "")}
        aria-label={title}
        onCancel={close}
        onClick={(e) => {
          if (
            e.target === e.currentTarget &&
            (e.clientX < e.currentTarget.getBoundingClientRect().left ||
              e.clientX > e.currentTarget.getBoundingClientRect().right ||
              e.clientY < e.currentTarget.getBoundingClientRect().top ||
              e.clientY > e.currentTarget.getBoundingClientRect().bottom)
          )
            close();
        }}
      >
        <div className="dialog-heading">
          <strong>{title}</strong>
          <button
            className="icon-btn"
            onClick={close}
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>
        {kind === "menu" && (
          <Sidebar pathname={pathname} open={open} close={close} />
        )}
        {kind === "theme" && (
          <div className="theme-choices">
            {(["light", "dark", "system"] as const).map((value, i) => {
              const Icon = [Sun, Moon, Monitor][i];
              return (
                <button
                  key={value}
                  onClick={() => chooseTheme(value)}
                  aria-pressed={theme === value}
                >
                  <Icon size={18} />
                  {value}
                  {theme === value && <Check size={16} />}
                </button>
              );
            })}
          </div>
        )}
        {kind === "search" && (
          <div
            className="palette"
            onKeyDown={(e) => {
              const items = [
                ...e.currentTarget.querySelectorAll<HTMLAnchorElement>(
                  ".result",
                ),
              ];
              const index = items.indexOf(
                document.activeElement as HTMLAnchorElement,
              );
              if (
                items.length &&
                (e.key === "ArrowDown" || e.key === "ArrowUp")
              ) {
                e.preventDefault();
                items[
                  e.key === "ArrowDown"
                    ? (index + 1) % items.length
                    : index <= 0
                      ? items.length - 1
                      : index - 1
                ]?.focus();
              }
              if (
                e.key === "Enter" &&
                document.activeElement === search.current &&
                items[0]
              ) {
                e.preventDefault();
                items[0].click();
              }
            }}
          >
            <label className="searchbox">
              <Search size={18} />
              <input
                ref={search}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search pages and projects"
                placeholder="Search pages and projects…"
                maxLength={100}
              />
            </label>
            <div className="results">
              {filtered.map((r) => (
                <Link
                  prefetch={false}
                  href={r.href}
                  key={r.href}
                  className="result"
                  onClick={close}
                >
                  <span>{r.title}</span>
                  <small>{r.kind}</small>
                  <ChevronRight size={14} />
                </Link>
              ))}
              {!filtered.length && (
                <p role="status">
                  No matches. Try a project name or page title.
                </p>
              )}
            </div>
          </div>
        )}
        {kind === "terminal" && <Terminal />}
      </dialog>
    </>
  );
}
