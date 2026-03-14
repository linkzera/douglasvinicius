import LazySiteScripts from './components/LazySiteScripts'
import NavBar from './components/home/NavBar'
import HeroSection from './components/home/HeroSection'
import AboutSection from './components/home/AboutSection'
import ExperienceSection from './components/home/ExperienceSection'
import SkillsSection from './components/home/SkillsSection'
import ProjectsSection from './components/home/ProjectsSection'
import EducationSection from './components/home/EducationSection'
import FooterSection from './components/home/FooterSection'

export const revalidate = 3600

export default function Home() {
  return (
    <>
      <NavBar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        <HeroSection />
        <div className="glow-divider"></div>
        <AboutSection />
        <div className="glow-divider"></div>
        <ExperienceSection />
        <div className="glow-divider"></div>
        <SkillsSection />
        <div className="glow-divider"></div>
        <ProjectsSection />
        <div className="glow-divider"></div>
        <EducationSection />
      </main>

      <FooterSection />
      <LazySiteScripts />
    </>
  )
}
