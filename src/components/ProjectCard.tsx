// Project summary card linking to its detail page.
import Image from "next/image";
import Link from "next/link";
import { TagChips } from "@/components/TagChips";
import { formatDate } from "@/lib/formatDate";
import { urlFor, type ProjectCardItem } from "@/lib/sanity";

interface ProjectCardProps {
  project: ProjectCardItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const title = project.title?.trim() || "Untitled project";
  const formattedDate = formatDate(project.date);
  const hasThumbnail = Boolean(project.thumbnail?.asset);
  const lqip = project.thumbnail?.asset?.metadata?.lqip;
  const alt = project.thumbnail?.alt?.trim() || title;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:border-accent/60"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        {hasThumbnail && project.thumbnail ? (
          <Image
            src={urlFor(project.thumbnail)
              .width(800)
              .height(500)
              .fit("crop")
              .url()}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            placeholder={lqip ? "blur" : "empty"}
            blurDataURL={lqip}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted">
            No preview image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {title}
          </h3>
          {formattedDate ? (
            <time
              dateTime={project.date}
              className="shrink-0 whitespace-nowrap text-xs font-medium text-muted"
            >
              {formattedDate}
            </time>
          ) : null}
        </div>

        <TagChips tags={project.tags} />

        {project.description ? (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
