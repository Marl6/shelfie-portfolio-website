import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { MetadataRow } from "@/components/shared/MetadataRow";
import { ProjectNav } from "@/components/sections/works/ProjectNav";
import { Footer } from "@/components/sections/contact/Footer";
import {
  getProjectBySlug,
  getProjectSlugs,
  getAdjacentProjects,
} from "@/lib/projects";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.heroImage.src }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <article className="pb-24 pt-28 md:pt-36">
        <header className="mx-auto max-w-editorial px-6 md:px-10">
          <Link href="/#works" className="eyebrow text-terracotta">
            ← Selected Works
          </Link>
          <h1 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-8xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-ink/70">
            {project.summary}
          </p>
          <MetadataRow
            className="mt-10 border-t border-hairline pt-8"
            items={[
              { term: "Year", value: project.year },
              { term: "Location", value: project.location },
              { term: "Typology", value: project.typology },
            ]}
          />
        </header>

        <div className="mt-14 md:mt-20">
          <ParallaxImage
            image={project.heroImage}
            priority
            sizes="100vw"
            className="aspect-[16/9] w-full"
            amount={8}
          />
        </div>

        <div className="mx-auto mt-16 max-w-3xl px-6 md:mt-24 md:px-10">
          <div className="prose-editorial">
            <MDXRemote source={project.content} />
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-editorial gap-6 px-6 md:mt-24 md:grid-cols-2 md:px-10">
          {project.gallery.map((image, i) => (
            <ParallaxImage
              key={i}
              image={image}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="aspect-[3/4] w-full"
              amount={10}
            />
          ))}
        </div>

        <div className="mt-28 px-6 md:mt-40 md:px-10">
          <ProjectNav prev={prev} next={next} />
        </div>
      </article>

      <Footer />
    </>
  );
}
