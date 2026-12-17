import type { Metadata } from "next";
import copy from "../data/not-found.json";
import BackToHomeLink from "./components/back-to-home-link";

export const metadata: Metadata = {
  title: copy.title,
};

export default function NotFound() {
  return (
    <main className="not-found" aria-labelledby="not-found-title">
      <p className="not-found-code" aria-hidden="true">{copy.code}</p>
      <h1 id="not-found-title" className="display">{copy.title}</h1>
      <p className="muted">{copy.description}</p>
      <BackToHomeLink className="book not-found-home" {...copy.homeLink} />
    </main>
  );
}
