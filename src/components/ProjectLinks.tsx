import type { Project } from "@/data/portfolio";
import { Icon } from "./Icons";

const base =
  "pf-angle pf-angle-ring relative z-20 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium font-pf-body leading-4 transition-colors duration-200 [--pf-angle-tip:0.6em] hover:[text-shadow:0_0_10px_color-mix(in_srgb,var(--pf-link)_75%,transparent)]";
const sizes = { sm: "h-8 px-3.5 text-[13px]", md: "h-10 px-5 text-sm" };

/** "Repo" and live-link buttons for a project, used on grid cards and project pages. */
export function ProjectLinks({ project: p, size = "sm" }: { project: Project; size?: "sm" | "md" }) {
  if (!p.repo && !p.live && !p.entry) return null;
  const icon = size === "sm" ? "size-4" : "size-5";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.repo && (
        <a
          className={`${base} ${sizes[size]} text-pf-heading [--pf-angle-stroke:var(--pf-text-muted)] hover:text-pf-link hover:[--pf-angle-stroke:var(--pf-link)]`}
          href={p.repo.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Icon name="github" className={icon} />
          {p.repo.label ?? "Repo"}
        </a>
      )}
      {p.live && (
        <a
          className={`${base} ${sizes[size]} text-pf-heading [--pf-angle-stroke:var(--pf-link)] hover:bg-pf-link/25`}
          href={p.live.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          {p.live.label ?? "Live"}
          <Icon name="arrowUpRight" className={icon} />
        </a>
      )}
      {p.entry && (
        <a
          className={`${base} ${sizes[size]} text-pf-text-subtle [--pf-angle-stroke:var(--pf-text-muted)] hover:text-pf-link hover:[--pf-angle-stroke:var(--pf-link)]`}
          href={p.entry.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          {p.entry.label}
          <Icon name="arrowUpRight" className={icon} />
        </a>
      )}
    </div>
  );
}
