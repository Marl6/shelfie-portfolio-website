export interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectFrontmatter {
  title: string;
  year: number;
  location: string;
  typology: string;
  summary: string;
  heroImage: ImageRef;
  gallery: ImageRef[];
  align: "left" | "right";
  order: number;
  featured: boolean;
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  content: string;
}

export type ProjectMeta = Omit<Project, "content">;
