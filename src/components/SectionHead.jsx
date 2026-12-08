import Spider from './Spider'
export default function SectionHead({ eyebrow, title, accent }) {
  return (
    <div className="mb-16">
      <p className="sec-eyebrow eyebrow mb-5"><Spider /> {eyebrow}</p>
      <h2 className="sec-title section-title text-5xl md:text-7xl">
        {title} {accent && <span className="text-crimson">{accent}</span>}
      </h2>
    </div>
  )
}
