import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-terracotta">404</p>
      <h1 className="mt-6 font-serif text-5xl font-light tracking-tight md:text-7xl">
        Nothing built here
      </h1>
      <p className="mt-5 max-w-sm font-sans leading-relaxed text-ink/70">
        The page you were looking for has moved or never existed.
      </p>
      <Link
        href="/"
        className="eyebrow mt-10 rounded-full bg-ink px-6 py-3 text-canvas transition-colors duration-500 ease-heavy hover:bg-terracotta"
      >
        Back to home
      </Link>
    </div>
  );
}
