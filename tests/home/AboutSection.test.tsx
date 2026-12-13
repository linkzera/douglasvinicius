import { render, screen } from '@testing-library/react'
import AboutSection from '@/app/components/home/AboutSection'
import { dicionarioPtBr } from '@/data/i18n/pt-BR'

describe('AboutSection', () => {
  it('renders the section heading and description text', () => {
    render(<AboutSection />)

    const heading = screen.getByRole('heading', { level: 2, name: /sobre/i })
    expect(heading).toBeVisible()

    const expectedText = dicionarioPtBr.sobre.paragrafo.map((segment) => segment.texto).join('')
    const paragraph = screen.getByText((_, element) => {
      return element?.tagName === 'P' && element.textContent === expectedText
    })
    expect(paragraph).toBeVisible()

    dicionarioPtBr.sobre.paragrafo
      .filter((segment) => segment.destaque)
      .forEach((segment) => {
        expect(screen.getByText(segment.texto)).toBeVisible()
      })
  })
})
