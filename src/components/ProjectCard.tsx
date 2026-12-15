import type { Project, ProjectCategory } from '../data/projects'
import type { Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import { assetUrl } from '../utils/assetUrl'
import DemoLabel from './DemoLabel'
import Heading, { type HeadingLevel } from './Heading'
import LocalizedLink from './LocalizedLink'
import Text from './Text'

type ProjectCardProps = {
  project: Localized<Project>
  category?: Localized<ProjectCategory>
  headingLevel?: HeadingLevel
}

export default function ProjectCard({ project, category, headingLevel = 2 }: ProjectCardProps) {
  const messages = useMessages()
  const titleId = `${project.id}-title`

  return (
    <li className="project-card">
      <img
        className="project-image"
        src={assetUrl(project.image)}
        alt={project.imageAlt.text}
        lang={project.imageAlt.lang}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
      />
      <div className="project-body">
        <p className="project-meta">
          {category ? (
            <span className="tag">
              <Text value={category.name} />
            </span>
          ) : null}
          {project.demo ? <DemoLabel /> : null}
        </p>
        <Heading level={headingLevel} className="project-title">
          <span id={titleId}>
            <Text value={project.title} />
          </span>
        </Heading>
        <p className="project-description">
          <Text value={project.description} />
        </p>
        {/* The title describes the link, so identical "Details" links stay distinguishable. */}
        <LocalizedLink
          className="back-link"
          to={`/projects/${project.id}`}
          aria-describedby={titleId}
        >
          {messages.projects.details} <span aria-hidden="true">→</span>
        </LocalizedLink>
      </div>
    </li>
  )
}
