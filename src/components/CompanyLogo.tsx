import type { CompanyId } from "../data/portfolio";

const logos: Record<CompanyId, { label: string; color: string }> = {
  airtel: { label: "Airtel", color: "#E40000" },
  infosys: { label: "Infosys", color: "#007CC3" },
  kyndryl: { label: "Kyndryl", color: "#FF462D" },
  paytm: { label: "Paytm", color: "#00BAF2" },
};

export default function CompanyLogo({
  companyId,
  size = 40,
}: {
  companyId: CompanyId;
  size?: number;
}) {
  const { label, color } = logos[companyId];

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-base/60 font-mono text-[10px] font-semibold uppercase tracking-tight"
      style={{ width: size, height: size, color }}
      aria-hidden="true"
      title={label}
    >
      {label.slice(0, 3)}
    </span>
  );
}
