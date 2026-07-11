import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Project, ProjectFrontmatter, ProjectMeta } from "@/types/project";

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

function readProject(fileName: string): Project {
  const slug = fileName.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  return { slug, content, ...(data as ProjectFrontmatter) };
}

export function getAllProjects(): Project[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(readProject)
    .sort((a, b) => a.order - b.order);
}

export function getProjectsMeta(): ProjectMeta[] {
  return getAllProjects().map(({ content: _content, ...meta }) => meta);
}

export function getProjectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getProjectBySlug(slug: string): Project | null {
  const file = `${slug}.mdx`;
  if (!fs.existsSync(path.join(PROJECTS_DIR, file))) return null;
  return readProject(file);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectMeta;
  next: ProjectMeta;
} {
  const all = getProjectsMeta();
  const i = all.findIndex((p) => p.slug === slug);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  return { prev, next };
}
