import { useParams } from 'react-router-dom'
import DemoLabel from '../components/DemoLabel'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import Text from '../components/Text'
import { findProject, findProjectCategory, getProjectsData, type Project } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import type { Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import { assetUrl } from '../utils/assetUrl'
import NotFoundPage from './NotFoundPage'

function ProjectDetails({ project }: { project: Localized<Project> }) {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(project.title.text)

  const category = findProjectCategory(getProjectsData(language).categories, project.categoryId)

  return (
    <article>
      <PageIntro eyebrow={messages.nav.projects} title={project.title} lead={project.description} />

      <div className="page-section project-details">
        <p className="project-meta">
          {category ? (
            <>
              <span className="project-meta-label">{messages.projects.category}:</span>
              <span className="tag">
                <Text value={category.name} />
              </span>
            </>
          ) : null}
          {project.demo ? <DemoLabel /> : null}
        </p>
        {project.demo ? <p className="section-note">{messages.projects.demoNote}</p> : null}

        <div className="project-layout">
          {project.image ? (
            <img
              className="project-image project-figure"
              src={assetUrl(project.image)}
              alt={project.imageAlt.text}
              lang={project.imageAlt.lang}
              width={640}
              height={400}
              decoding="async"
            />
          ) : null}

          <div className="project-facts">
            <section className="info-card">
              <h2 className="info-card-title">{messages.projects.goal}</h2>
              <p className="info-card-text">
                <Text value={project.goal} />
              </p>
            </section>

            <section className="info-card">
              <h2 className="info-card-title">{messages.projects.features}</h2>
              <ul className="check-list">
                {project.features.map((feature) => (
                  <li key={feature.text}>
                    <Text value={feature} />
                  </li>
                ))}
              </ul>
            </section>

            <section className="info-card">
              <h2 className="info-card-title">{messages.projects.technologies}</h2>
              <ul className="chip-list">
                {project.technologies.map((technology) => (
                  <li className="chip chip-tech" key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <LocalizedLink className="back-link" to="/projects">
          <span aria-hidden="true">←</span> {messages.projects.back}
        </LocalizedLink>
      </div>
    </article>
  )
}

/** Details of one project at /:lang/projects/:id; an unknown id shows the 404 page (FR-05). */
export default function ProjectDetailsPage() {
  const { id } = useParams()
  const project = findProject(useLanguage(), id)

  return project ? <ProjectDetails project={project} /> : <NotFoundPage />
}
