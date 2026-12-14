import { createContent } from '../i18n/localize'
import en from './en/careers.json'
import ky from './ky/careers.json'
import ru from './ru/careers.json'

export type CareerPath = {
  id: string
  title: string
  description: string
  responsibilities: string[]
  skills: string[]
  technologies: string[]
}

export type CareerLevel = {
  id: string
  title: string
  description: string
  skills: string[]
  tasks: string[]
  technologies: string[]
}

export type Partner = {
  id: string
  name: string
  logo?: string
  logoAlt?: string
}

export type Internship = {
  id: string
  title: string
  description: string
}

export type CareersContent = {
  paths: CareerPath[]
  partners: Partner[]
  internships: Internship[]
  roadmap: CareerLevel[]
}

const source: CareersContent = ru

export const getCareersContent = createContent(source, { ky, en })
