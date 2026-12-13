import type { ReactNode } from 'react'

export type FilterOption<T extends string> = {
  value: T
  label: ReactNode
}

type FilterBarProps<T extends string> = {
  label: string
  options: FilterOption<T>[]
  selected: T
  onSelect: (value: T) => void
  controls: string
}

export default function FilterBar<T extends string>({
  label,
  options,
  selected,
  onSelect,
  controls,
}: FilterBarProps<T>) {
  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          className="filter-option"
          type="button"
          aria-pressed={option.value === selected}
          aria-controls={controls}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
