import { render, screen } from '@testing-library/react'
import HeroSection from '@/app/components/home/HeroSection'

describe('HeroSection', () => {
  it('renders the headline and CTAs', () => {
    render(<HeroSection />)

    expect(screen.getByRole('heading', { level: 1, name: /Douglas Vinicius/i })).toBeVisible()
    expect(screen.getByRole('link', { name: /E-mail/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeInTheDocument()
  })
})
