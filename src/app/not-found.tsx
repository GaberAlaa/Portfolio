// Custom 404 page matching dark site styling when a route or project slug is not found.
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page animate-fade-in py-16 sm:py-24">
      <div className="max-w-xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base text-muted">
          The page or project you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Browse Projects
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-border bg-surface/60 px-6 py-2.5 text-sm font-medium text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors hover:border-accent/50 hover:bg-surface hover:text-accent"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
