// Home page displaying intro, photo, navigation CTAs, experience, and featured project.
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import {
  HOME_PAGE_QUERY,
  sanityFetch,
  SITE_SETTINGS_QUERY,
  urlFor,
  type HomePageData,
  type SiteSettings,
} from "@/lib/sanity";

export default async function HomePage() {
  const [home, settings] = await Promise.all([
    sanityFetch<HomePageData | null>({ query: HOME_PAGE_QUERY }),
    sanityFetch<SiteSettings | null>({ query: SITE_SETTINGS_QUERY }),
  ]);

  const displayName = settings?.name?.trim() || "Gaber Tahoon";
  const aboutText = home?.aboutText?.trim();
  const hasPhoto = Boolean(home?.photo?.asset);
  const photoLqip = home?.photo?.asset?.metadata?.lqip;
  const photoAlt = home?.photo?.alt?.trim() || displayName;
  const experienceParagraphs = (home?.experience ?? []).filter((p) =>
    Boolean(p?.trim())
  );
  const featuredProject = home?.featuredProject?.slug
    ? home.featuredProject
    : null;

  return (
    <div className="container-page space-y-16 py-12 sm:py-16">
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {displayName}
          </h1>

          {aboutText ? (
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted sm:text-lg">
              {aboutText}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              See Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              Contact me
            </Link>
          </div>
        </div>

        {hasPhoto && home?.photo ? (
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-surface md:mx-0 md:max-w-none">
            <Image
              src={urlFor(home.photo)
                .width(800)
                .height(1000)
                .fit("crop")
                .url()}
              alt={photoAlt}
              fill
              priority
              sizes="(max-width: 767px) 320px, 320px"
              className="object-cover"
              placeholder={photoLqip ? "blur" : "empty"}
              blurDataURL={photoLqip}
            />
          </div>
        ) : null}
      </section>

      {experienceParagraphs.length > 0 ? (
        <section aria-labelledby="experience-heading" className="max-w-3xl">
          <h2
            id="experience-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Experience
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
            {experienceParagraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {featuredProject ? (
        <section aria-labelledby="featured-heading">
          <h2
            id="featured-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Featured Project
          </h2>
          <div className="mt-5 max-w-md">
            <ProjectCard project={featuredProject} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
