import { render, screen } from '@testing-library/react'
import AboutSection from '@/app/components/home/AboutSection'

describe('AboutSection', () => {
  it('renders the section heading and description text', () => {
    render(<AboutSection />)

    const heading = screen.queryByRole('heading', { level: 2, name: /sobre/i })
    if (!heading) {
      throw new Error('A seção Sobre deve renderizar um título com o texto "Sobre".')
    }
    expect(heading).toBeVisible()

    const description = screen.queryByText(/Desenvolvedor de software com sólida experiência em backend/i)
    if (!description) {
      throw new Error('A descrição da seção Sobre não foi renderizada conforme o esperado.')
    }
    expect(description).toBeVisible()
  })
})
