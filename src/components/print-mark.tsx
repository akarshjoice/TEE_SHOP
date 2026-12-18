import type { PrintId } from "@/lib/catalog";

export function PrintMark({ id }: { id: PrintId }) {
  switch (id) {
    case "alpha":
      return (
        <div className="flex flex-col items-center font-serif leading-none">
          <span className="text-[46cqw]">Α</span>
          <span className="my-[10cqw] block h-px w-1/2 bg-current" />
          <span className="text-[46cqw]">Ω</span>
        </div>
      );
    case "afraid":
      return (
        <p className="text-center font-sans text-[16cqw] font-medium uppercase leading-tight tracking-label">
          Be not
          <br />
          afraid
        </p>
      );
    case "lux":
      return (
        <svg viewBox="0 0 64 64" className="w-full" aria-hidden>
          <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 18v28M18 32h28" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "pax":
      return (
        <div className="relative aspect-square w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-serif text-[22cqw] tracking-brand">
            PAX
          </div>
        </div>
      );
    case "risen":
      return (
        <svg viewBox="0 0 80 72" className="w-full" aria-hidden>
          <path
            d="M18 64V38c0-14 9-24 22-24s22 10 22 24v26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M12 64h56" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="40" cy="40" r="2.4" fill="currentColor" />
        </svg>
      );
    case "follow":
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 40 36" className="w-[46%]" aria-hidden>
            <path
              d="M20 4v22M20 4 11 13M20 4l9 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
          <span className="mt-[6cqw] font-sans text-[14cqw] font-medium uppercase tracking-label">
            Follow
          </span>
        </div>
      );
    case "heart":
      return (
        <svg viewBox="0 0 64 80" className="w-full" aria-hidden>
          <path d="M32 6v12M25 12h14" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M32 30c0 0-14-10-18 0s2 18 18 30c16-12 22-20 18-30s-18 0-18 0z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "host":
      return (
        <svg viewBox="0 0 64 64" className="w-full" aria-hidden>
          <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 20v24M22 32h20" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "michael":
      return (
        <svg viewBox="0 0 64 84" className="w-full" aria-hidden>
          <path d="M32 8v64" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 72h16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 34h36" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 34c4-8 10-12 18-12s14 4 18 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "lamb":
      return (
        <svg viewBox="0 0 80 56" className="w-full" aria-hidden>
          <ellipse cx="38" cy="30" rx="18" ry="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="56" cy="24" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 18c2-4 6-5 8-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M28 40v8M36 42v8M46 42v8M54 40v7" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 64 64" className="w-full" aria-hidden>
          <path
            d="M32 6 37 24h18L41 35l5 19-14-10-14 10 5-19L9 24h18z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "noel":
      return (
        <p className="text-center font-serif text-[28cqw] leading-none tracking-brand">Noël</p>
      );
    case "water":
      return (
        <svg viewBox="0 0 80 36" className="w-full" aria-hidden>
          <path
            d="M4 8c8 0 8 8 16 8s8-8 16-8 8 8 16 8 8-8 16-8 8 8 8 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4 18c8 0 8 8 16 8s8-8 16-8 8 8 16 8 8-8 16-8 8 8 8 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4 28c8 0 8 6 16 6s8-6 16-6 8 6 16 6 8-6 16-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    default:
      return null;
  }
}
