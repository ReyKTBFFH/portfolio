import { ArrowUpRight, Cpu, Shield, Terminal } from "lucide-react";
import { SiRedhat } from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import { about, certifications, principles } from "../data/portfolio";

const principleIcons = { shield: Shield, terminal: Terminal, cpu: Cpu };

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading
          section="ABOUT"
          label="operator.profile"
          title="Infrastructure that stays secure while it scales"
        />

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.summary.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {about.highlights.map((h) => (
              <div key={h.label} className="card p-5">
                <div className="font-mono text-2xl font-semibold text-accent-ink">{h.value}</div>
                <div className="mt-1 text-sm text-muted">{h.label}</div>
              </div>
            ))}
            <a
              href={certifications.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="card group col-span-2 p-5 transition-colors hover:border-[#EE0000]/40"
            >
              <div className="flex items-center gap-2 font-semibold">
                <SiRedhat size={18} className="text-[#EE0000]" /> Red Hat certified
              </div>
              <ul className="mt-3 space-y-2">
                {certifications.credentials.map((c) => (
                  <li key={c.short} className="flex gap-3 text-sm">
                    <span className="w-16 shrink-0 font-mono text-xs leading-5 text-[#EE0000]">{c.short}</span>
                    <span className="text-muted">
                      {c.name}
                      {c.exam && <span className="font-mono text-xs text-faint"> · {c.exam}</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-faint group-hover:text-ink">
                Verify ID {certifications.certId} <ArrowUpRight size={12} />
              </p>
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {principles.map((p) => {
            const Icon = principleIcons[p.icon];
            return (
              <div key={p.title} className="card h-full p-6 transition-colors hover:border-accent/30">
                <span className="inline-flex rounded-lg bg-accent/10 p-2.5 text-accent-ink">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
