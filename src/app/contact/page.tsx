// Contact page displaying the four direct links inside an elevated dark card.
import type { Metadata } from "next";
import {
  sanityFetch,
  SITE_SETTINGS_QUERY,
  type SiteSettings,
} from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Contact me | Gaber Tahoon",
  description: "Direct contact links for Gaber Tahoon.",
};

interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  external: boolean;
}

function isSafeHttpUrl(url?: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

export default async function ContactPage() {
  const settings = await sanityFetch<SiteSettings | null>({
    query: SITE_SETTINGS_QUERY,
  });

  const links: ContactLinkItem[] = [];

  if (settings?.email?.trim()) {
    const email = settings.email.trim();
    links.push({
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      external: false,
    });
  }

  if (isSafeHttpUrl(settings?.linkedinUrl)) {
    links.push({
      label: "LinkedIn",
      value: settings.linkedinUrl.trim(),
      href: settings.linkedinUrl.trim(),
      external: true,
    });
  }

  if (isSafeHttpUrl(settings?.githubUrl)) {
    links.push({
      label: "GitHub",
      value: settings.githubUrl.trim(),
      href: settings.githubUrl.trim(),
      external: true,
    });
  }

  if (isSafeHttpUrl(settings?.resumeUrl)) {
    links.push({
      label: "Resume",
      value: "View on Google Drive",
      href: settings.resumeUrl.trim(),
      external: true,
    });
  }

  return (
    <section className="container-page animate-fade-in py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Contact me
        </h1>
        <p className="mt-3 text-base text-muted">
          Reach out directly or browse my profiles and resume below.
        </p>

        {links.length > 0 ? (
          <ul className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 px-5 py-4.5 transition-colors hover:bg-surface-hover sm:px-6"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-subtle">
                      {item.label}
                    </div>
                    <div className="mt-1 truncate text-base font-medium text-foreground transition-colors group-hover:text-accent">
                      {item.value}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-sm text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    {item.external ? "↗" : "→"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-sm text-muted">
            Contact links have not been configured yet.
          </p>
        )}
      </div>
    </section>
  );
}
