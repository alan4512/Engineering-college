import { createContent, type Localized } from '../i18n/localize'
import en from './en/technologies.json'
import ky from './ky/technologies.json'
import ru from './ru/technologies.json'

export type TechnologyType = 'language' | 'tool'

export type TechnologyGroup = {
  id: TechnologyType
  title: string
  description: string
}

export type Technology = {
  id: string
  name: string
  type: TechnologyType
  icon: string
  iconAlt: string
  purpose: string
}

/** An area of Software Engineering with example technologies; not an official course list. */
type TechnologyCategorySource = {
  id: string
  icon: string
  title: string
  description: string
  examples: { id: string; icon: string; name: string; purpose: string }[]
}

export type TechnologyCategory = Localized<TechnologyCategorySource>

type TechnologiesData = {
  groups: TechnologyGroup[]
  items: Technology[]
  categories: TechnologyCategorySource[]
}

const source = ru as TechnologiesData

export const getTechnologies = createContent(source, { ky, en })
