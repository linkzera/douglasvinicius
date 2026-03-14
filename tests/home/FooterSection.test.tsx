import { render, screen } from '@testing-library/react'
import FooterSection from '@/app/components/home/FooterSection'
import { contactLinks } from '@/data/home/contacts'

describe('FooterSection', () => {
  it('renders contact links with correct hrefs and mobile items', () => {
    const { container } = render(<FooterSection />)

    contactLinks.forEach((link) => {
      const matches = screen.getAllByRole('link', { name: link.label })
      expect(matches.length).toBeGreaterThan(0)
      matches.forEach((anchor) => {
        expect(anchor).toHaveAttribute('href', link.href)
      })
    })

    const mobileBar = container.querySelector('.mobile-bar')
    expect(mobileBar).toBeInTheDocument()

    const mobileAnchors = Array.from(mobileBar?.querySelectorAll('a') ?? [])
    expect(mobileAnchors).toHaveLength(contactLinks.length)

    contactLinks.forEach((link) => {
      const mobileAnchor = mobileAnchors.find((anchor) => anchor.textContent?.includes(link.label))
      expect(mobileAnchor).toBeDefined()
      if (!mobileAnchor) return

      expect(mobileAnchor).toHaveAttribute('href', link.href)
      expect(mobileAnchor).toHaveAttribute('data-redirect-message', link.redirectMessage)
    })
  })
})
