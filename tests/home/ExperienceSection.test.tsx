import { render, screen } from '@testing-library/react'
import ExperienceSection from '@/app/components/home/ExperienceSection'
import { experiences } from '@/data/home/experiences'

describe('ExperienceSection', () => {
  it('exibe o título e cada experiência com seus períodos', () => {
    render(<ExperienceSection />)

    expect(screen.getByRole('heading', { name: /experiência/i })).toBeVisible()

    experiences.forEach((experience) => {
      expect(screen.getByText(experience.company)).toBeVisible()
      expect(screen.getByText(experience.periodLabel)).toBeVisible()
    })
  })
})
