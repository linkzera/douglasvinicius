/* eslint-disable react/display-name */

import { render, screen } from '@testing-library/react'

const siteScriptsRendered = jest.fn()

jest.mock('@/app/components/home/NavBar', () => () => <div data-testid="nav-bar">Navbar</div>)
jest.mock('@/app/components/home/HeroSection', () => () => <div data-testid="hero">Hero</div>)
jest.mock('@/app/components/home/AboutSection', () => () => <div data-testid="about">Sobre</div>)
jest.mock('@/app/components/home/ExperienceSection', () => () => <div data-testid="experience">Experiência</div>)
jest.mock('@/app/components/home/SkillsSection', () => () => <div data-testid="skills">Skills</div>)
jest.mock('@/app/components/home/ProjectsSection', () => () => <div data-testid="projects">Projetos</div>)
jest.mock('@/app/components/home/EducationSection', () => () => <div data-testid="education">Educação</div>)
jest.mock('@/app/components/home/FooterSection', () => () => <div data-testid="footer">Footer</div>)
jest.mock('@/app/components/SiteScripts', () => () => {
  siteScriptsRendered()
  return null
})

// Mock next/dynamic so dynamic(() => import('./SiteScripts')) returns the mocked component synchronously
jest.mock('next/dynamic', () => (factory: () => { default?: unknown }) => {
  try {
    const mod = jest.requireMock('@/app/components/SiteScripts')
    return mod && (mod.default || mod)
  } catch (_e) {
    const res = factory()
    return res && (res.default || res)
  }
})

import Home from '@/app/page'


describe('Home page layout', () => {
  it('renderiza todas as seções principais e aciona os scripts', () => {
    render(<Home />)

    expect(screen.getByTestId('nav-bar')).toBeInTheDocument()
    expect(screen.getByTestId('hero')).toBeInTheDocument()
    expect(screen.getByTestId('about')).toBeInTheDocument()
    expect(screen.getByTestId('experience')).toBeInTheDocument()
    expect(screen.getByTestId('skills')).toBeInTheDocument()
    expect(screen.getByTestId('projects')).toBeInTheDocument()
    expect(screen.getByTestId('education')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()

    expect(siteScriptsRendered).toHaveBeenCalled()
  })
})
