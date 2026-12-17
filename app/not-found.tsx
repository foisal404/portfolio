import type { Metadata } from "next";
import Link from "next/link";
import copy from "../data/not-found.json";

export const metadata: Metadata = {
  title: copy.title,
};

export default function NotFound() {
  return (
    <main className="not-found" aria-labelledby="not-found-title">
      <p className="not-found-code" aria-hidden="true">{copy.code}</p>
      <h1 id="not-found-title" className="display">{copy.title}</h1>
      <p className="muted">{copy.description}</p>
      <Link href={copy.homeLink.href} className="book not-found-home">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="m11 6-6 6 6 6m-6-6h14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {copy.homeLink.label}
      </Link>
    </main>
  );
}
