import IntroCard from "./components/home/intro-card";
import ProjectsCard from "./components/home/projects-card";
import ConnectCard from "./components/home/connect-card";
import PortraitCard from "./components/home/portrait-card";
import AboutCard from "./components/home/about-card";
import ExperienceCard from "./components/home/experience-card";
import TechnologyCard from "./components/home/technology-card";
import CertificatesCard from "./components/home/certificates-card";
import BlogCard from "./components/home/blog-card";

export default function Home() {
  return (
    <main id="home" className="frame bento">
      <IntroCard />
      <ProjectsCard />
      <ConnectCard />
      <PortraitCard />
      <AboutCard />
      <ExperienceCard />
      <TechnologyCard />
      <CertificatesCard />
      <BlogCard />
    </main>
  );
}
