// Home page displaying intro, framed portrait, navigation CTAs, experience, and wide featured project spotlight.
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
    <div className="container-page animate-fade-in space-y-16 py-12 sm:space-y-20 sm:py-16">
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {displayName}
          </h1>

          {aboutText ? (
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-muted sm:text-lg">
              {aboutText}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              See Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-border bg-surface/60 px-6 py-2.5 text-sm font-medium text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors hover:border-accent/50 hover:bg-surface hover:text-accent"
            >
              Contact me
            </Link>
          </div>
        </div>

        {hasPhoto && home?.photo ? (
          <div className="mx-auto w-full max-w-xs rounded-2xl border border-border bg-surface p-1.5 shadow-2xl shadow-black/45 md:mx-0 md:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-background">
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent ring-1 ring-inset ring-white/10"
              />
            </div>
          </div>
        ) : null}
      </section>

      {experienceParagraphs.length > 0 ? (
        <section
          aria-labelledby="experience-heading"
          className="max-w-3xl border-t border-border/80 pt-12"
        >
          <h2
            id="experience-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Experience
          </h2>
          <div className="mt-5 space-y-4 border-l border-border pl-5 text-base leading-relaxed text-muted sm:pl-6">
            {experienceParagraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {featuredProject ? (
        <section
          aria-labelledby="featured-heading"
          className="border-t border-border/80 pt-12"
        >
          <h2
            id="featured-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Featured Project
          </h2>
          <div className="mt-6">
            <ProjectCard project={featuredProject} variant="featured" />
          </div>
        </section>
      ) : null}
    </div>
  );
}
