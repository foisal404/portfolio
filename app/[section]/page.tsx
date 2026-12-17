import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import problemSolving from "../../data/problem-solving.json";
import BackToHomeLink from "../components/back-to-home-link";
import ExperienceList from "../components/experience-list";
import { technologies } from "../components/home/technology-card";
import ProblemSolving from "../components/problem-solving";
import ProjectList from "../components/project-list";

type SectionPageProps = PageProps<"/[section]">;

type Section = { title: string; content: ReactNode; standalone?: boolean; detailClass?: string };

const sections = new Map<string, Section>(Object.entries({
  projects: {
    title: "Projects",
    content: <ProjectList />,
    detailClass: "detail-projects",
  },
  "about-me": {
    title: "About Me",
    content: (
      <>
        <p>I’m Foisal Ahmmed Shagor, a software engineer in Dhaka. I’m passionate about solving real-world problems through technology.</p>
        <p>I build full-stack web, mobile, and desktop applications with React, Next.js, TypeScript, Node.js, and NestJS.</p>

        <section className="about-detail-section" aria-labelledby="about-education">
          <h2 id="about-education" className="card-title">Education</h2>
          <p><strong>Bachelor of Science in Computer Science and Engineering</strong></p>
          <p>Daffodil International University</p>
        </section>

        <section className="about-detail-section" aria-labelledby="about-skills">
          <h2 id="about-skills" className="card-title">Skills</h2>
          <ul className="about-skills">
            {technologies.map(({ slug, title }) => (
              <li className="pill" key={slug}>{title}</li>
            ))}
          </ul>
        </section>
      </>
    ),
  },
  experience: {
    title: "Experience",
    content: <ExperienceList />,
    detailClass: "detail-experience",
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
    <main className={page.detailClass ? "frame detail " + page.detailClass : "frame detail"}>
      <BackToHomeLink className="detail-back" />
      <h1 className="display">{page.title}</h1>
      <div className="detail-content">{page.content}</div>
    </main>
  );
}
