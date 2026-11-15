import { useEffect, useState } from "react";
import { Briefcase, FolderGit2, LineChart, Mail, Menu, Server, Terminal, User, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiRedhatopenshift } from "react-icons/si";
import { nav, profile } from "../data/portfolio";

const navIcons: Record<string, LucideIcon> = {
  About: User,
  Skills: Terminal,
  Experience: Briefcase,
  Projects: FolderGit2,
  Platform: Server,
  Impact: LineChart,
  Contact: Mail,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "border-b border-border bg-[#0F0F0F]/95 backdrop-blur-md" : "border-b border-border/60 bg-[#0F0F0F]/80"
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <SiRedhatopenshift size={26} className="text-accent" />
          <span className="hidden font-display text-[17px] font-semibold tracking-tight text-ink lg:inline">
            OpenShift
          </span>
          <span className="hidden h-5 w-px bg-border lg:inline-block" />
          <span className="font-display text-[17px] font-medium tracking-tight text-ink">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const Icon = navIcons[item.label];
            return (
              <a
                key={item.href}
                href={item.href}
                className="link-underline inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
              >
                {Icon && <Icon size={15} />}
                {item.label}
              </a>
            );
          })}
          <a
            href={profile.resumeUrl}
            download
            className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-accent/20"
          >
            Résumé
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-base/95 md:hidden">
          <div className="section-shell flex flex-col gap-1 py-4">
            {nav.map((item) => {
              const Icon = navIcons[item.label];
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-muted hover:bg-surface hover:text-ink"
                >
                  {Icon && <Icon size={16} />}
                  {item.label}
                </a>
              );
            })}
            <a
              href={profile.resumeUrl}
              download
              className="mt-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-center text-sm font-medium"
            >
              Download Résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
