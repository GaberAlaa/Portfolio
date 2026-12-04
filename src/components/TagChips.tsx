// Small read-only monospace tag chips for displaying project categories.
import type { Tag } from "@/lib/sanity";

interface TagChipsProps {
  tags?: Tag[] | null;
  className?: string;
}

export function TagChips({ tags, className = "" }: TagChipsProps) {
  const validTags = (tags ?? []).filter((tag): tag is Tag =>
    Boolean(tag?._id && tag?.title)
  );
  if (validTags.length === 0) return null;

  return (
    <ul
      aria-label="Tags"
      className={`flex flex-wrap gap-1.5 ${className}`}
    >
      {validTags.map((tag) => (
        <li
          key={tag._id}
          className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight text-muted"
        >
          {tag.title}
        </li>
      ))}
    </ul>
  );
}
