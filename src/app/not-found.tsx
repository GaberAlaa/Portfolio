// Custom 404 page matching site styling when a route or project slug is not found.
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base text-muted">
          The page or project you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Browse Projects
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
