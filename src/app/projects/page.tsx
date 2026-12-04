// Projects page displaying the gradient-overlay featured slider, custom tag checkboxes, and newest-first card grid.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectFilter } from "@/components/ProjectFilter";
import { Slider } from "@/components/Slider";
import { formatDate } from "@/lib/formatDate";
import {
  FEATURED_PROJECTS_QUERY,
  PROJECTS_QUERY,
  sanityFetch,
  TAGS_QUERY,
  urlFor,
  type FeaturedProjectItem,
  type ProjectCardItem,
  type Tag,
} from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Projects | Gaber Tahoon",
  description: "Featured and published projects by Gaber Tahoon.",
};

export default async function ProjectsPage() {
  const [projects, featuredProjects, tags] = await Promise.all([
    sanityFetch<ProjectCardItem[] | null>({ query: PROJECTS_QUERY }),
    sanityFetch<FeaturedProjectItem[] | null>({
      query: FEATURED_PROJECTS_QUERY,
    }),
    sanityFetch<Tag[] | null>({ query: TAGS_QUERY }),
  ]);

  const safeProjects = (projects ?? []).filter((p) =>
    Boolean(p?._id && p?.slug)
  );
  const safeFeatured = (featuredProjects ?? []).filter((p) =>
    Boolean(p?._id && p?.slug)
  );
  const safeTags = (tags ?? []).filter((t) => Boolean(t?._id && t?.title));

  return (
    <div className="container-page animate-fade-in py-12 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Projects
      </h1>

      {safeFeatured.length > 0 ? (
        <section aria-labelledby="featured-projects-heading" className="mt-8">
          <h2
            id="featured-projects-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Featured
          </h2>
          <Slider label="Featured projects" className="mt-4">
            {safeFeatured.map((project) => {
              const hasThumbnail = Boolean(project.thumbnail?.asset);
              const lqip = project.thumbnail?.asset?.metadata?.lqip;
              const alt =
                project.thumbnail?.alt?.trim() ||
                project.title ||
                "Featured project";
              const formattedDate = formatDate(project.date);

              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/35 transition-colors hover:border-accent/45"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-background sm:aspect-[21/9]">
                    {hasThumbnail && project.thumbnail ? (
                      <Image
                        src={urlFor(project.thumbnail)
                          .width(1400)
                          .height(600)
                          .fit("crop")
                          .url()}
                        alt={alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 976px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        placeholder={lqip ? "blur" : "empty"}
                        blurDataURL={lqip}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-mono text-sm text-subtle">
                        No preview image
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/95 via-[#050914]/45 to-transparent"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 pt-12 sm:px-7 sm:pb-6">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                        Featured{formattedDate ? ` · ${formattedDate}` : ""}
                      </p>
                      <h3 className="mt-1 truncate text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                        {project.title || "Untitled project"}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-background/70 px-3 py-1 font-mono text-xs text-foreground backdrop-blur-md transition-all group-hover:translate-x-0.5 group-hover:border-accent/50 group-hover:text-accent"
                    >
                      View →
                    </span>
                  </div>
                </Link>
              );
            })}
          </Slider>
        </section>
      ) : null}

      <section
        aria-labelledby="all-projects-heading"
        className={safeFeatured.length > 0 ? "mt-14" : "mt-8"}
      >
        <h2
          id="all-projects-heading"
          className={
            safeFeatured.length > 0
              ? "mb-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              : "sr-only"
          }
        >
          All Projects
        </h2>
        <ProjectFilter projects={safeProjects} tags={safeTags} />
      </section>
    </div>
  );
}
