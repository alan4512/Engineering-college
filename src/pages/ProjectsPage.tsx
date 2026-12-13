import { useState } from 'react'
import FilterBar from '../components/FilterBar'
import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import Text from '../components/Text'
import { getPageContent } from '../data/pages'
import { findProjectCategory, getProjectsData } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

const ALL = 'all'
const LIST_ID = 'project-list'

export default function ProjectsPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.projects)
  const [selected, setSelected] = useState(ALL)

  const page = getPageContent(language).projects
  const { categories, projects } = getProjectsData(language)
  const visible =
    selected === ALL ? projects : projects.filter((project) => project.categoryId === selected)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <p className="section-note">{messages.projects.provisional}</p>
        <FilterBar
          label={messages.projects.filterLabel}
          selected={selected}
          onSelect={setSelected}
          controls={LIST_ID}
          options={[
            { value: ALL, label: messages.filters.all },
            ...categories.map((category) => ({
              value: category.id,
              label: <Text value={category.name} />,
            })),
          ]}
        />
        <div id={LIST_ID} aria-live="polite">
          {visible.length === 0 ? (
            <p className="filter-empty">{messages.projects.empty}</p>
          ) : (
            <ul className="info-grid">
              {visible.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  category={findProjectCategory(categories, project.categoryId)}
                />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
