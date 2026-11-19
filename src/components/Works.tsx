import Link from "next/link";
import { profile, projectCategories, projects, type Project } from "@/data/portfolio";
import { Icon } from "./Icons";
import { ProjectLinks } from "./ProjectLinks";
import { RevealGroup } from "./Reveal";
import { SectionIntro, Tag } from "./ui";

/** Status chip over the banner: award first, then explicit status, then in-progress / verified. */
function statusLabel(p: Project): { text: string; tone: "award" | "live" | "plain" } | undefined {
  if (p.award) return { text: `🏆 ${p.award.split(" · ")[0]}`, tone: "award" };
  if (p.status) return { text: p.status, tone: /live/i.test(p.status) ? "live" : "plain" };
  if (p.inProgress) return { text: "In progress", tone: "plain" };
  if (p.verified) return { text: "✅ Verified by Extern", tone: "plain" };
  return undefined;
}

function WorkCard({ project: p }: { project: Project }) {
  // Dates stay on the project pages; on the grid a row of recent dates reads as rushed.
  const meta = p.company?.name ? [p.company.name] : [];
  const status = statusLabel(p);
  const contain = p.bannerFit === "contain";
  return (
    <article className="pf-cut pf-cut-ring group relative flex h-full flex-col bg-pf-surface [--pf-cut-stroke:var(--pf-border)] hover:[--pf-cut-stroke:var(--pf-link)]">
      <Link className="absolute inset-0 z-10" href={`/work/${p.slug}/`}>
        <span className="sr-only">{p.title}</span>
      </Link>

      <div className="pf-reveal-content flex flex-1 flex-col">

      {/* Banner */}
      <div className="relative aspect-[16/5] w-full overflow-hidden bg-black">
        {p.heroImage && (
          <img
            alt=""
            className={`absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 ${
              contain ? "object-contain" : "object-cover object-left"
            }`}
            decoding="async"
            loading="lazy"
            src={p.heroImage}
          />
        )}
        {/* banner melts into the card body */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-pf-surface" />
        {status && (
          <span
            className={`pf-angle absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 font-medium font-pf-body text-[11px] leading-[13px] backdrop-blur-md ${
              status.tone === "award"
                ? "bg-pf-accent text-white"
                : status.tone === "live"
                  ? "bg-black/75 text-white"
                  : "bg-black/75 text-pf-text"
            }`}
          >
            {status.tone === "live" && <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-[#3ddc97]" />}
            {status.text}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        {meta.length > 0 && (
          <p className="flex items-center gap-2 font-pf-body text-pf-text-muted text-xs leading-4">
            {p.company?.logo && <img alt="" className="size-5 shrink-0 rounded-full object-cover" decoding="async" loading="lazy" src={p.company.logo} />}
            <span className="truncate">{meta.join(" · ")}</span>
          </p>
        )}

        <div className="flex flex-col gap-2">
          <h4 className="font-pf-display font-semibold text-[20px] text-pf-heading leading-6 tracking-[-0.5px] transition-colors group-hover:text-pf-link">
            {p.shortTitle ?? p.title}
          </h4>
          <p className="line-clamp-3 font-pf-body text-pf-text-subtle text-sm leading-5">{p.description}</p>
        </div>

        {p.highlights && p.highlights.length > 0 && (
          <dl
            className={`grid gap-3 border-pf-border border-y py-3 ${
              p.highlights.length >= 3 ? "grid-cols-3" : "grid-cols-2"
            }`}
          >
            {p.highlights.slice(0, 3).map((h) => (
              <div key={h.label} className="flex min-w-0 flex-col gap-1">
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-pf-heading font-semibold text-[22px] text-pf-link leading-6 [overflow-wrap:anywhere]">{h.value}</dd>
                <dd className="font-pf-body text-[11px] text-pf-text-muted leading-[14px]">{h.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flex flex-wrap gap-2">
          {p.tags.slice(0, 4).map((t) => (
            <Tag key={t} small>
              {t}
            </Tag>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <ProjectLinks project={p} />
          <span
            aria-hidden="true"
            className="ml-auto inline-flex h-8 shrink-0 items-center gap-1 font-medium font-pf-body text-[13px] text-pf-text-subtle transition-colors group-hover:text-pf-link"
          >
            Case study
            <Icon name="caretRight" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
      </div>
    </article>
  );
}

/**
 * Columns follow the card count so a row never ends in a gap: two cards get two wide columns,
 * three get three on desktop, and on tablets an odd last card spans the full row.
 */
function CardGrid({ items }: { items: Project[] }) {
  const cols =
    items.length >= 3
      ? "md:grid-cols-2 xl:grid-cols-3 md:[&>li:last-child:nth-child(odd)]:col-span-2 xl:[&>li:last-child:nth-child(odd)]:col-span-1"
      : items.length === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-2 xl:grid-cols-3";
  return (
    <ul className={`grid grid-cols-1 gap-6 ${cols}`}>
      {items.map((p, i) => (
        <li key={p.slug} className="pf-reveal" style={{ "--pf-i": i } as React.CSSProperties}>
          {/* drop-shadow sits outside the clipped card so the hover glow follows its cut corners */}
          <div className="h-full transition-[filter,transform] duration-300 hover:-translate-y-1 hover:[filter:drop-shadow(0_16px_28px_rgba(145,0,17,0.55))] motion-reduce:hover:translate-y-0">
            <WorkCard project={p} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Older work kept one click away, so it doesn't leave half-empty rows in the grid. */
function MoreWork({ items }: { items: Project[] }) {
  const names = items.map((p) => p.shortTitle ?? p.title).join(", ");
  return (
    <details className="group/more flex flex-col">
      <summary className="pf-angle pf-angle-ring flex w-fit cursor-pointer list-none items-center gap-2 px-4 py-2 font-medium font-pf-body text-pf-text-subtle text-sm transition-colors [--pf-angle-stroke:var(--pf-border)] hover:text-pf-link hover:[--pf-angle-stroke:var(--pf-link)] [&::-webkit-details-marker]:hidden">
        <Icon name="caretDown" className="size-4 transition-transform group-open/more:rotate-180" />
        <span className="group-open/more:hidden">
          Show {items.length} more: {names}
        </span>
        <span className="hidden group-open/more:inline">Hide {names}</span>
      </summary>
      <div className="mt-6">
        <CardGrid items={items} />
      </div>
    </details>
  );
}

export function Works() {
  const groups = projectCategories
    .map((c) => ({ ...c, items: projects.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="scroll-mt-[var(--pf-nav-height,4rem)]" id="works">
      <div className="border-pf-border border-t bg-pf-canvas">
        <SectionIntro title="Work samples" text={profile.worksIntro} />
      </div>
      <div className="bg-pf-canvas px-4 pt-2 pb-10 md:px-16 md:pb-16">
        <RevealGroup>
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14">
          {/* Jump to an area */}
          <nav aria-label="Project areas" className="flex flex-wrap gap-2 md:justify-center">
            {groups.map((g) => (
              <a
                key={g.id}
                className="pf-angle pf-angle-ring inline-flex items-center gap-2 px-4 py-2 font-medium font-pf-body text-pf-heading text-sm transition-colors [--pf-angle-stroke:var(--pf-border)] hover:text-pf-link hover:[--pf-angle-stroke:var(--pf-link)]"
                href={`#works-${g.id}`}
              >
                {g.title}
                <span className="text-pf-text-muted tabular-nums">{g.items.filter((p) => !p.archived).length}</span>
              </a>
            ))}
          </nav>

          {groups.map((g) => (
            <div key={g.id} className="flex scroll-mt-28 flex-col gap-6" id={`works-${g.id}`}>
              <div className="flex flex-col gap-1.5 border-pf-accent border-l-2 pl-4">
                <h3 className="font-pf-heading font-semibold text-[30px] text-pf-heading leading-8 md:text-[36px] md:leading-10">
                  {g.title}
                </h3>
                <p className="max-w-[70ch] font-pf-body text-pf-text-subtle text-sm leading-5 md:text-base md:leading-6">{g.blurb}</p>
              </div>
              <CardGrid items={g.items.filter((p) => !p.archived)} />
              {g.items.some((p) => p.archived) && <MoreWork items={g.items.filter((p) => p.archived)} />}
            </div>
          ))}
        </div>
        </RevealGroup>
      </div>
    </section>
  );
}
