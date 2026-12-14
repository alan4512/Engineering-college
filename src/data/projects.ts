import { createContent, type Localized } from '../i18n/localize'
import type { Language } from '../i18n/languages'
import en from './en/projects.json'
import ky from './ky/projects.json'
import ru from './ru/projects.json'

export type ProjectCategory = {
  id: string
  name: string
  provisional: boolean
}

export type Project = {
  id: string
  title: string
  description: string
  categoryId: string
  image: string
  imageAlt: string
  goal: string
  features: string[]
  technologies: string[]
  demo?: boolean
}

type ProjectsData = {
  categories: ProjectCategory[]
  projects: Project[]
}

const source: ProjectsData = ru

export const getProjectsData = createContent(source, { ky, en })

export function findProject(
  language: Language,
  id: string | undefined,
): Localized<Project> | undefined {
  return getProjectsData(language).projects.find((project) => project.id === id)
}

export function findProjectCategory(
  categories: Localized<ProjectCategory>[],
  id: string,
): Localized<ProjectCategory> | undefined {
  return categories.find((category) => category.id === id)
}
