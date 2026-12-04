// Client-side tag filter with custom-styled checkboxes (OR logic) and responsive card grid.
"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { ProjectCardItem, Tag } from "@/lib/sanity";

interface ProjectFilterProps {
  projects: ProjectCardItem[];
  tags: Tag[];
}

export function ProjectFilter({ projects, tags }: ProjectFilterProps) {
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);

  const validTags = tags.filter((tag) => Boolean(tag?._id && tag?.title));
  const selectedSet = new Set(selectedTagIds);

  const filteredProjects =
    selectedTagIds.length === 0
      ? projects
      : projects.filter((project) =>
          (project.tags ?? []).some(
            (tag) => Boolean(tag?._id) && selectedSet.has(tag._id)
          )
        );

  function toggleTag(tagId: string) {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId]
    );
  }

  return (
    <div>
      {validTags.length > 0 ? (
        <fieldset className="mt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <legend className="text-sm font-medium text-foreground">
                Filter by tag
              </legend>
              <span className="font-mono text-xs text-subtle">
                {filteredProjects.length} of {projects.length}
              </span>
            </div>

            {selectedTagIds.length > 0 ? (
              <button
                type="button"
                onClick={() => setSelectedTagIds([])}
                className="font-mono text-xs font-medium text-accent transition-colors hover:text-accent-hover hover:underline"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {validTags.map((tag) => {
              const checked = selectedSet.has(tag._id);
              return (
                <label
                  key={tag._id}
                  className={`inline-flex cursor-pointer select-none items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-background ${
                    checked
                      ? "border-accent/50 bg-accent/12 text-foreground"
                      : "border-border bg-surface text-muted hover:border-white/25 hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTag(tag._id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                      checked
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-white/25 bg-background/70"
                    }`}
                  >
                    {checked ? (
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-2.5 w-2.5"
                      >
                        <path d="M2.5 6.2 5 8.7 9.5 3.5" />
                      </svg>
                    ) : null}
                  </span>
                  <span>{tag.title}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"}
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border bg-surface/60 px-6 py-12 text-center">
          <p className="text-base font-medium text-foreground">
            {projects.length === 0
              ? "No projects have been published yet."
              : "No projects match the selected tags."}
          </p>
          {selectedTagIds.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelectedTagIds([])}
              className="mt-4 inline-flex items-center rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-surface"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
