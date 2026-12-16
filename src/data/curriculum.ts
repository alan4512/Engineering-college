import { createContent, type Localized } from '../i18n/localize'
import type { Language } from '../i18n/languages'
import curriculumEn from './en/curriculum.json'
import roadmapEn from './en/roadmap.json'
import curriculumKy from './ky/curriculum.json'
import roadmapKy from './ky/roadmap.json'
import curriculumRu from './ru/curriculum.json'
import roadmapRu from './ru/roadmap.json'

export type Subject = {
  id: string
  name: string
  description?: string
  icon?: string
  demo?: boolean
}

export type Semester = {
  id: string
  number: number
  subjects: Subject[]
}

export type AcademicYear = {
  id: string
  year: number
  semesters: Semester[]
}

export type RoadmapItem = {
  id: string
  title: string
  description: string
  demo?: boolean
}

export type RoadmapYear = {
  id: string
  year: number
  title: string
  items: RoadmapItem[]
}

export type CurriculumYear = Localized<RoadmapYear> & {
  semesters: Localized<Semester>[]
}

const academicYearsSource: AcademicYear[] = curriculumRu
const roadmapSource: RoadmapYear[] = roadmapRu

const getAcademicYears = createContent(academicYearsSource, { ky: curriculumKy, en: curriculumEn })
const getRoadmapYears = createContent(roadmapSource, { ky: roadmapKy, en: roadmapEn })

const cache = new Map<Language, CurriculumYear[]>()

export function getCurriculumYears(language: Language): CurriculumYear[] {
  let years = cache.get(language)
  if (!years) {
    const academicYears = getAcademicYears(language)
    years = getRoadmapYears(language).map((roadmapYear) => ({
      ...roadmapYear,
      semesters: academicYears.find((item) => item.year === roadmapYear.year)?.semesters ?? [],
    }))
    cache.set(language, years)
  }
  return years
}
