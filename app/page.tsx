import contactData from "../data/contact.json";
import IntroCard from "./components/home/intro-card";
import ProjectsCard from "./components/home/projects-card";
import ConnectCard from "./components/home/connect-card";
import PortraitCard from "./components/home/portrait-card";
import AboutCard from "./components/home/about-card";
import ExperienceCard from "./components/home/experience-card";
import TechnologyCard from "./components/home/technology-card";
import ProblemSolvingCard from "./components/home/problem-solving-card";
import BlogCard from "./components/home/blog-card";

export default function Home() {
  return (
    <main id="home" className="frame bento">
      <IntroCard />
      <ProjectsCard />
      <ConnectCard content={contactData.ui} />
      <PortraitCard />
      <AboutCard />
      <ExperienceCard />
      <TechnologyCard />
      <ProblemSolvingCard />
      <BlogCard />
    </main>
  );
}
