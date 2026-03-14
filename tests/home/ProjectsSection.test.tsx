import { render, screen } from '@testing-library/react'
import ProjectsSection from '@/app/components/home/ProjectsSection'
import { projects } from '@/data/home/projects'

describe('ProjectsSection', () => {
  it('renders the heading and cards for each project', () => {
    render(<ProjectsSection />)

    expect(screen.getByRole('heading', { name: /Projetos/i })).toBeVisible()

    projects.forEach((project) => {
      const projectHeading = screen.getByRole('heading', { name: project.name })
      const projectLink = projectHeading.closest('a')

      expect(projectHeading).toBeInTheDocument()

      if (!projectLink) {
        throw new Error(`Não foi possível achar o link do projeto ${project.name}`)
      }

      expect(projectLink).toHaveAttribute('href', project.href)

      project.tags.forEach((tag) => {
        expect(screen.getAllByText(new RegExp(tag, 'i')).length).toBeGreaterThan(0)
      })
    })
  })
})
