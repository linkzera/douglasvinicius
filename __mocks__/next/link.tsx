import type { AnchorHTMLAttributes, ReactNode } from 'react'

type NextLinkProps = {
  children: ReactNode
} & AnchorHTMLAttributes<HTMLAnchorElement>

export default function NextLink({ children, ...props }: NextLinkProps) {
  return (
    <a {...props} aria-label={props['aria-label'] ?? undefined}>
      {children}
    </a>
  )
}
