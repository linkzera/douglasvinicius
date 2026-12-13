type Props = {
  number: string
  title: string
  headingId?: string
}

export default function SectionHeading({ number, title, headingId }: Props) {
  return (
    <div className="mb-12">
      <p className="section-num mb-3">
        {number}.
      </p>
      <h2 id={headingId} className="font-serif text-3xl sm:text-4xl tracking-tight text-paper">
        {title}
      </h2>
      <div className="h-px w-full bg-line mt-8" aria-hidden="true"></div>
    </div>
  )
}
