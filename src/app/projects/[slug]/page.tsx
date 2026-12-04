// Project detail page with framed showcase image slider, title, date, tags, and description.
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Slider } from "@/components/Slider";
import { TagChips } from "@/components/TagChips";
import { formatDate } from "@/lib/formatDate";
import {
  PROJECT_BY_SLUG_QUERY,
  PROJECT_SLUGS_QUERY,
  sanityFetch,
  urlFor,
  type ProjectDetail,
  type ProjectSlug,
} from "@/lib/sanity";

export async function generateStaticParams() {
  const slugs = await sanityFetch<ProjectSlug[] | null>({
    query: PROJECT_SLUGS_QUERY,
  });

  return (slugs ?? [])
    .filter((item) => Boolean(item?.slug))
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await sanityFetch<ProjectDetail | null>({
    query: PROJECT_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!project) {
    return {
      title: "Project not found | Gaber Tahoon",
    };
  }

  return {
    title: `${project.title} | Gaber Tahoon`,
    description: project.description?.trim().slice(0, 160) || undefined,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await sanityFetch<ProjectDetail | null>({
    query: PROJECT_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!project) {
    notFound();
  }

  const title = project.title?.trim() || "Untitled project";
  const formattedDate = formatDate(project.date);

  const validImages = (project.images ?? []).filter((img) =>
    Boolean(img?.asset)
  );
  const galleryImages =
    validImages.length > 0
      ? validImages
      : project.thumbnail?.asset
        ? [project.thumbnail]
        : [];

  return (
    <article className="container-page animate-fade-in py-10 sm:py-14">
      {galleryImages.length > 0 ? (
        <section
          aria-label={`${title} images`}
          className="rounded-2xl border border-border bg-surface p-2 shadow-2xl shadow-black/45 sm:p-3"
        >
          <Slider label={`${title} gallery`}>
            {galleryImages.map((image, index) => {
              const lqip = image.asset?.metadata?.lqip;
              const alt =
                image.alt?.trim() ||
                (galleryImages.length > 1
                  ? `${title} image ${index + 1}`
                  : title);

              return (
                <div
                  key={image._key || index}
                  className="relative aspect-[16/10] max-h-[580px] w-full overflow-hidden rounded-xl bg-[#050914]"
                >
                  <Image
                    src={urlFor(image).width(1920).quality(85).url()}
                    alt={alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 976px"
                    className="object-contain"
                    placeholder={lqip ? "blur" : "empty"}
                    blurDataURL={lqip}
                  />
                </div>
              );
            })}
          </Slider>
        </section>
      ) : null}

      <div className={galleryImages.length > 0 ? "pt-10 sm:pt-12" : ""}>
        <header className="max-w-3xl border-b border-border/80 pb-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h1>
            {formattedDate ? (
              <time
                dateTime={project.date}
                className="shrink-0 font-mono text-sm font-medium text-subtle"
              >
                {formattedDate}
              </time>
            ) : null}
          </div>

          <TagChips tags={project.tags} className="mt-4" />
        </header>

        {project.description?.trim() ? (
          <div className="mt-8 max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted sm:text-lg">
            {project.description}
          </div>
        ) : null}
      </div>
    </article>
  );
}
