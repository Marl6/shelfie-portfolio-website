"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { useLenisScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof Link> & {
  children: ReactNode;
  className?: string;
};

export function AnimatedUnderlineLink({ children, className, ...props }: Props) {
  const router = useRouter();
  const lenis = useLenisScroll();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    props.onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const href = typeof props.href === "string" ? props.href : props.href?.toString();
    if (!href) return;
    const url = new URL(href, window.location.origin);
    if (!url.hash || url.origin !== window.location.origin) return;

    e.preventDefault();
    router.push(`${url.pathname}${url.hash}`, { scroll: false });
    lenis?.scrollToHash(url.hash, url.pathname);
  };

  return (
    <Link
      {...props}
      onClick={handleClick}
      className={cn(
        "group relative inline-block",
        "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full",
        "after:origin-right after:scale-x-0 after:bg-current",
        "after:transition-transform after:duration-500 after:ease-heavy",
        "hover:after:origin-left hover:after:scale-x-100",
        "focus-visible:after:origin-left focus-visible:after:scale-x-100",
        className,
      )}
    >
      {children}
    </Link>
  );
}
