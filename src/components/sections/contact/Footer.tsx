import { RollingText } from "@/components/motion/RollingText";
import { AnimatedUnderlineLink } from "@/components/motion/AnimatedUnderlineLink";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-ink text-canvas"
    >
      <div className="border-b border-canvas/10 py-14 md:py-20">
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>
        <RollingText text={site.contact.cta} />
      </div>

      <div className="mx-auto grid max-w-editorial grid-cols-1 gap-12 px-6 py-16 md:grid-cols-12 md:px-10 md:py-24">
        <div className="md:col-span-5">
          <p className="eyebrow text-terracotta-soft">{site.contact.label}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block font-serif text-3xl font-light tracking-tight text-canvas transition-colors duration-500 ease-heavy hover:text-terracotta-soft md:text-5xl"
          >
            {site.email}
          </a>
        </div>

        <div className="flex flex-col gap-4 md:col-span-4 md:col-start-7">
          {site.contact.lines.map((line) => (
            <p
              key={line.slice(0, 20)}
              className="font-sans leading-relaxed text-canvas/70"
            >
              {line}
            </p>
          ))}
        </div>

        <nav
          aria-label="Social"
          className="flex flex-col gap-3 md:col-span-2 md:col-start-11"
        >
          {site.contact.socials.map((s) => (
            <AnimatedUnderlineLink
              key={s.label}
              href={s.href}
              className="eyebrow text-canvas/80"
            >
              {s.label}
            </AnimatedUnderlineLink>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex max-w-editorial flex-col gap-2 px-6 pb-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="eyebrow text-canvas/50">
          © {new Date().getFullYear()} {site.name} — {site.base}
        </p>
        <p className="eyebrow text-canvas/50">
          Made with{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="#e63950"
            aria-hidden="true"
            className="inline-block"
          >
            <path d="M12 21s-6.7-4.35-9.3-8.1C.8 10.1 1.2 6.5 4.2 4.9c2.3-1.2 4.8-.3 6.3 1.5.5.6.9 1.2 1.5 1.2s1-.6 1.5-1.2c1.5-1.8 4-2.7 6.3-1.5 3 1.6 3.4 5.2 1.5 8-2.6 3.75-9.3 8.1-9.3 8.1z" />
          </svg>{" "}
          by{" "}
          <a
            href="https://www.instagram.com/marlouiee_/"
            className="underline underline-offset-4 hover:text-canvas"
            target="_blank"
            rel="noreferrer"
          >
            Owen
          </a>
        </p>
      </div>
    </footer>
  );
}
