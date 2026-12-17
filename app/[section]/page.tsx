import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type SectionPageProps = PageProps<"/[section]">;

const sections = new Map(Object.entries({
  projects: {
    title: "Projects",
    content: (
      <>
        <p>Four or more shipped projects across ERP, fintech, and cloud.</p>
        <p>Production web, mobile, and cloud systems built for scale.</p>
      </>
    ),
  },
  "about-me": {
    title: "About Me",
    content: (
      <>
        <p>I’m Foisal Ahmmed Shagor, a software engineer in Dhaka. I’m passionate about solving real-world problems through technology.</p>
        <p>I build full-stack web, mobile, and desktop applications with React, Next.js, TypeScript, Node.js, and NestJS.</p>
      </>
    ),
  },
  experience: {
    title: "Experience",
    content: (
      <>
        <h2 className="card-title">Junior Software Engineer</h2>
        <p>Flynest Global PLC</p>
        <p>Sep 2025 – Oct 2026</p>
      </>
    ),
  },
  certificates: {
    title: "Certificates",
    content: <p>No certificates have been published yet.</p>,
  },
  blog: {
    title: "Blog",
    content: <p>No posts have been published yet.</p>,
  },
  contact: {
    title: "Contact",
    content: (
      <>
        <p>Open to work in Dhaka and available for hybrid roles.</p>
        <p>Booking details haven’t been published yet.</p>
      </>
    ),
  },
}));

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(sections.keys(), (section) => ({ section }));
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section } = await params;
  return { title: sections.get(section)?.title };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  const page = sections.get(section);

  if (!page) notFound();

  return (
    <main className="frame detail">
      <Link href="/" className="detail-back">← Portfolio</Link>
      <h1 className="display">{page.title}</h1>
      <div className="detail-content">{page.content}</div>
    </main>
  );
}
