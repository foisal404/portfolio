import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import problemSolving from "../../data/problem-solving.json";
import BackToHomeLink from "../components/back-to-home-link";
import ExperienceList from "../components/experience-list";
import ProblemSolving from "../components/problem-solving";

type SectionPageProps = PageProps<"/[section]">;

type Section = { title: string; content: ReactNode; standalone?: boolean };

const sections = new Map<string, Section>(Object.entries({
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
    content: <ExperienceList />,
  },
  "problem-solving": {
    title: problemSolving.title,
    content: <ProblemSolving />,
    standalone: true,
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
  return [...sections.keys(), "certificates"].map((section) => ({ section }));
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section } = await params;
  return { title: sections.get(section)?.title };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  if (section === "certificates") permanentRedirect("/problem-solving");

  const page = sections.get(section);

  if (!page) notFound();
  if (page.standalone) return page.content;

  return (
    <main className={section === "experience" ? "frame detail detail-experience" : "frame detail"}>
      <BackToHomeLink className="detail-back" />
      <h1 className="display">{page.title}</h1>
      <div className="detail-content">{page.content}</div>
    </main>
  );
}
