// Project summary card with elevated dark surface styling and optional wide featured spotlight variant.
import Image from "next/image";
import Link from "next/link";
import { TagChips } from "@/components/TagChips";
import { formatDate } from "@/lib/formatDate";
import { urlFor, type ProjectCardItem } from "@/lib/sanity";

interface ProjectCardProps {
  project: ProjectCardItem;
  variant?: "default" | "featured";
}

export function ProjectCard({
  project,
  variant = "default",
}: ProjectCardProps) {
  const title = project.title?.trim() || "Untitled project";
  const formattedDate = formatDate(project.date);
  const hasThumbnail = Boolean(project.thumbnail?.asset);
  const lqip = project.thumbnail?.asset?.metadata?.lqip;
  const alt = project.thumbnail?.alt?.trim() || title;
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group overflow-hidden rounded-2xl border border-border bg-surface shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-hover hover:shadow-xl hover:shadow-black/35 ${
        isFeatured
          ? "grid grid-cols-1 md:grid-cols-[1.15fr_1fr]"
          : "flex h-full flex-col"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-background/70 ${
          isFeatured
            ? "aspect-[16/10] md:h-full md:min-h-[260px] md:aspect-auto"
            : "aspect-[16/10]"
        }`}
      >
        {hasThumbnail && project.thumbnail ? (
          <Image
            src={urlFor(project.thumbnail)
              .width(isFeatured ? 1100 : 800)
              .height(isFeatured ? 700 : 500)
              .fit("crop")
              .url()}
            alt={alt}
            fill
            sizes={
              isFeatured
                ? "(max-width: 768px) 100vw, 540px"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            placeholder={lqip ? "blur" : "empty"}
            blurDataURL={lqip}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-xs text-subtle">
            No preview image
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isFeatured ? "p-6 sm:p-8" : "p-5"
        }`}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3
              className={`font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent ${
                isFeatured ? "text-xl sm:text-2xl" : "text-lg"
              }`}
            >
              {title}
            </h3>
            {formattedDate ? (
              <time
                dateTime={project.date}
                className="shrink-0 whitespace-nowrap font-mono text-xs text-subtle"
              >
                {formattedDate}
              </time>
            ) : null}
          </div>

          <TagChips tags={project.tags} />

          {project.description ? (
            <p
              className={`text-sm leading-relaxed text-muted ${
                isFeatured ? "line-clamp-4 sm:text-base" : "line-clamp-3"
              }`}
            >
              {project.description}
            </p>
          ) : null}
        </div>

        {isFeatured ? (
          <div className="pt-2 font-mono text-xs font-medium text-accent transition-transform duration-200 group-hover:translate-x-0.5">
            View project →
          </div>
        ) : null}
      </div>
    </Link>
  );
}
