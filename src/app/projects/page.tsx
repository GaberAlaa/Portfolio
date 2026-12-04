// Projects page displaying the featured slider, tag checkboxes, and newest-first card grid.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectFilter } from "@/components/ProjectFilter";
import { Slider } from "@/components/Slider";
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
    <div className="container-page py-12 sm:py-16">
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

              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug}`}
                  className="group block overflow-hidden rounded-xl border border-border bg-background transition-colors hover:border-accent/60"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface sm:aspect-[21/9]">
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
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        placeholder={lqip ? "blur" : "empty"}
                        blurDataURL={lqip}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                        No preview image
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {project.title || "Untitled project"}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-sm text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      →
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
        className={safeFeatured.length > 0 ? "mt-12" : "mt-8"}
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
