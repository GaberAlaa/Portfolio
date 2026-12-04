// Client-side tag filter (OR logic) and responsive grid for project cards.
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
            <legend className="text-sm font-medium text-foreground">
              Filter by tag
            </legend>
            {selectedTagIds.length > 0 ? (
              <button
                type="button"
                onClick={() => setSelectedTagIds([])}
                className="text-xs font-medium text-accent hover:underline"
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
                  className={`inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    checked
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-background text-foreground hover:bg-surface"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTag(tag._id)}
                    className="h-4 w-4 rounded border-border accent-accent"
                  />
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
        <div className="mt-8 rounded-xl border border-border bg-surface/50 px-6 py-12 text-center">
          <p className="text-base font-medium text-foreground">
            {projects.length === 0
              ? "No projects have been published yet."
              : "No projects match the selected tags."}
          </p>
          {selectedTagIds.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelectedTagIds([])}
              className="mt-4 inline-flex items-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
