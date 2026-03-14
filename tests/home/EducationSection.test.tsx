import { render, screen } from '@testing-library/react'
import EducationSection from '@/app/components/home/EducationSection'

describe('EducationSection', () => {
  it('renders the education details', () => {
    render(<EducationSection />)

    expect(screen.getByRole('heading', { level: 3, name: /Universidade Estácio de Sá/i })).toBeVisible()
    expect(screen.getByText(/Tecnólogo em Análise e Desenvolvimento de Sistemas/i)).toBeInTheDocument()
    expect(screen.getByText('Nov/2021 – Abr/2024 · Concluído')).toBeInTheDocument()
  })
})
