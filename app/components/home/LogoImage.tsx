'use client'

import { useState } from 'react'
import { useLocale } from '../../i18n/LocaleProvider'

type LogoImageProps = {
  src?: string
  alt: string
  size: 'sm' | 'md'
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
}

export default function LogoImage({ src, alt, size }: LogoImageProps) {
  const { dicionario } = useLocale()
  const [hasError, setHasError] = useState(!src)
  const shapeClasses = `${sizeClasses[size]} rounded-full border border-line-soft shrink-0`

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={`${dicionario.projetos.placeholderLogo} ${alt}`}
        className={`${shapeClasses} inline-flex items-center justify-center bg-ink-raise text-paper-faint`}
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20V7l8-4 8 4v13H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 20v-6h6v6M8 9h.01M12 9h.01M16 9h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size === 'sm' ? 24 : 32}
      height={size === 'sm' ? 24 : 32}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      onError={() => setHasError(true)}
      className={`${shapeClasses} object-cover`}
    />
  )
}
