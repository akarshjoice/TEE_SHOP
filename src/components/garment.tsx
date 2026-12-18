import type { GarmentId, PrintId } from "@/lib/catalog";
import { garments } from "@/lib/catalog";
import { PrintMark } from "@/components/print-mark";
import { cn } from "@/lib/utils";

const wide = new Set<PrintId>(["afraid", "noel", "follow", "water", "alpha"]);

const topFor = (kind: string) => {
  if (kind === "hoodie") return "33%";
  if (kind === "crew") return "36%";
  if (kind === "kids") return "39%";
  return "33%";
};

export function GarmentFrame({
  garment,
  print,
  alt,
  className,
}: {
  garment: GarmentId;
  print: PrintId;
  alt: string;
  className?: string;
}) {
  const spec = garments[garment];
  return (
    <div className={cn("relative overflow-hidden bg-paper-deep", className)}>
      <img src={spec.src} alt={alt} className="h-full w-full object-cover" />
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 -translate-x-1/2 [container-type:inline-size]",
          wide.has(print) ? "w-[34%]" : "w-[20%]",
          spec.tone === "light" ? "text-paper mix-blend-screen" : "text-ink mix-blend-multiply",
        )}
        style={{ top: topFor(spec.kind) }}
      >
        <PrintMark id={print} />
      </div>
    </div>
  );
}
