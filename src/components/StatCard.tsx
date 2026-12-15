import Placeholder from './Placeholder'
import Text, { type Content } from './Text'

type StatCardProps = {
  /** A number counted from the site itself; without it the card shows a placeholder (UX-09). */
  value?: number
  label: Content
  description: Content
}

/** Card with one figure, its label and a short note. Never shows a value that is not confirmed. */
export default function StatCard({ value, label, description }: StatCardProps) {
  const pending = value === undefined

  return (
    <li className={pending ? 'stat-card stat-card-pending' : 'stat-card'}>
      <p className="stat-value" aria-hidden={pending ? true : undefined}>
        {pending ? '—' : value}
      </p>
      <h3 className="stat-label">
        <Text value={label} />
      </h3>
      <p className="stat-description">
        <Text value={description} />
      </p>
      {pending ? <Placeholder /> : null}
    </li>
  )
}
