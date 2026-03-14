import { render, screen } from '@testing-library/react'
import NavBar from '@/app/components/home/NavBar'

describe('NavBar', () => {
  it('shows main navigation links', () => {
    render(<NavBar />)

    expect(screen.getAllByRole('link', { name: /Sobre/i })).not.toHaveLength(0)
    expect(screen.getAllByRole('link', { name: /Experiência/i })).not.toHaveLength(0)
    expect(screen.getAllByRole('link', { name: /Skills/i })).not.toHaveLength(0)
    expect(screen.getAllByRole('link', { name: /Projetos/i })).not.toHaveLength(0)
    expect(screen.getAllByRole('link', { name: /Educação/i })).not.toHaveLength(0)
  })
})
