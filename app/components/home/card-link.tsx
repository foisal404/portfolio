import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

type CardLinkProps = {
  href: LinkProps["href"];
  className: string;
  children: ReactNode;
};

export function CardLink({ href, className, children }: CardLinkProps) {
  return (
    <Link href={href} className={"card " + className + " linked"}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={className ? "arrow " + className : "arrow"} aria-hidden="true">↗</span>
  );
}
