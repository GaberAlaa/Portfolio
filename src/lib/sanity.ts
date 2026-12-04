// Read-only Sanity client, image URL helper, types, and GROQ queries.
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { createClient, defineQuery, type QueryParams } from "next-sanity";

function assertEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

const projectId = assertEnv(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "NEXT_PUBLIC_SANITY_PROJECT_ID"
);
const dataset = assertEnv(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "NEXT_PUBLIC_SANITY_DATASET"
);
const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

// Disable CDN so 60-second Next.js revalidation always receives published updates promptly.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

export async function sanityFetch<QueryResult>({
  query,
  params = {},
  revalidate = 60,
}: {
  query: string;
  params?: QueryParams;
  revalidate?: number | false;
}): Promise<QueryResult> {
  return client.fetch<QueryResult>(query, params, {
    next: { revalidate },
  });
}

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export interface SanityImage {
  _key?: string;
  asset?: {
    _id: string;
    url: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width: number;
        height: number;
      };
    };
  } | null;
  alt?: string | null;
  hotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
  } | null;
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  } | null;
}

export interface Tag {
  _id: string;
  title: string;
}

export interface ProjectCardItem {
  _id: string;
  title: string;
  slug: string;
  date: string;
  thumbnail?: SanityImage | null;
  tags?: Tag[] | null;
  featured?: boolean | null;
  description: string;
}

export interface FeaturedProjectItem {
  _id: string;
  title: string;
  slug: string;
  date: string;
  thumbnail?: SanityImage | null;
}

export interface ProjectDetail extends ProjectCardItem {
  images?: SanityImage[] | null;
}

export interface HomePageData {
  aboutText?: string | null;
  photo?: SanityImage | null;
  experience?: string[] | null;
  featuredProject?: ProjectCardItem | null;
}

export interface SiteSettings {
  name?: string | null;
  email?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  resumeUrl?: string | null;
}

export interface ProjectSlug {
  slug: string;
}

// Shared projection for Sanity images with dimensions, LQIP, and crop/hotspot metadata.
const imageFields = /* groq */ `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions {
        width,
        height
      }
    }
  },
  alt,
  hotspot,
  crop
`;

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings"][0]{
    name,
    email,
    linkedinUrl,
    githubUrl,
    resumeUrl
  }
`);

export const HOME_PAGE_QUERY = defineQuery(/* groq */ `
  *[_type == "homePage"][0]{
    aboutText,
    photo {
      ${imageFields}
    },
    experience,
    featuredProject->{
      _id,
      title,
      "slug": slug.current,
      date,
      thumbnail {
        ${imageFields}
      },
      "tags": tags[]->{
        _id,
        title
      },
      description
    }
  }
`);

export const PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)] | order(date desc, _createdAt desc){
    _id,
    title,
    "slug": slug.current,
    date,
    thumbnail {
      ${imageFields}
    },
    "tags": tags[]->{
      _id,
      title
    },
    featured,
    description
  }
`);

export const FEATURED_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && featured == true && defined(slug.current)] | order(date desc, _createdAt desc){
    _id,
    title,
    "slug": slug.current,
    date,
    thumbnail {
      ${imageFields}
    }
  }
`);

export const TAGS_QUERY = defineQuery(/* groq */ `
  *[_type == "tag"] | order(title asc){
    _id,
    title
  }
`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    date,
    thumbnail {
      ${imageFields}
    },
    images[]{
      _key,
      ${imageFields}
    },
    "tags": tags[]->{
      _id,
      title
    },
    featured,
    description
  }
`);

export const PROJECT_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && defined(slug.current)]{
    "slug": slug.current
  }
`);
