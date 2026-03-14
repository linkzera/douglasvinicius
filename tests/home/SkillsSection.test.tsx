import { render, screen } from '@testing-library/react'

import SkillsSection from 'app/components/home/SkillsSection'
import { skillGroups } from 'data/home/skills'

describe('SkillsSection', () => {
  it('renders the heading and all expected skills', () => {
    render(<SkillsSection />)

    const heading = screen.getByRole('heading', { name: /Habilidades Técnicas/i })
    expect(heading).toBeInTheDocument()

    for (const group of skillGroups) {
      expect(screen.getByText(group.title)).toBeInTheDocument()
      expect(group.skills).not.toHaveLength(0)

      const [firstSkill] = group.skills
      const firstSkillBadge = screen.getByText(firstSkill.label)
      expect(firstSkillBadge).toBeInTheDocument()
      expect(firstSkillBadge).toHaveClass('skill-badge')

      for (const skill of group.skills) {
        expect(screen.getByText(skill.label)).toBeInTheDocument()
      }
    }
  })
})
