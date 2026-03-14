import type { ReactNode } from 'react'

type Props = {
  number: string
  title: string
  icon: ReactNode
}

export default function SectionHeading({ number, title, icon }: Props) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="section-num">{number}</span>
      <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
        {icon}
      </div>
      <h2 className="text-2xl font-bold">{title}</h2>
    </div>
  )
}
