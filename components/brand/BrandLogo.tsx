import { GasparTechMark } from "./GasparTechMark";

/** The GasparTech logo (GT mark + name), used by every navigation bar and the footer. */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <GasparTechMark className="h-8 w-auto text-text" />
      <span className="font-display text-lg font-bold tracking-tight">
        Gaspar<span className="text-accent">Tech</span>
      </span>
    </span>
  );
}
