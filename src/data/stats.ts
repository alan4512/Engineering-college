import { createContent } from '../i18n/localize'
import en from './en/stats.json'
import ky from './ky/stats.json'
import ru from './ru/stats.json'

export type StatItem = {
  id: string
  label: string
  description: string
}

export type StatsContent = {
  eyebrow: string
  title: string
  intro: string
  note: string
  items: StatItem[]
}

const source: StatsContent = ru

export const getStatsContent = createContent(source, { ky, en })
