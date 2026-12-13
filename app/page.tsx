import LazySiteScripts from './components/LazySiteScripts'
import LocaleProvider from './i18n/LocaleProvider'
import NavBar from './components/home/NavBar'
import HeroSection from './components/home/HeroSection'
import AboutSection from './components/home/AboutSection'
import ExperienceSection from './components/home/ExperienceSection'
import SkillsSection from './components/home/SkillsSection'
import ProjectsSection from './components/home/ProjectsSection'
import EducationSection from './components/home/EducationSection'
import FooterSection from './components/home/FooterSection'

export default function Home() {
  return (
    <LocaleProvider>
      <NavBar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
      </main>

      <FooterSection />
      <LazySiteScripts />
    </LocaleProvider>
  )
}
