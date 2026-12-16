import CurriculumRoadmap from '../components/CurriculumRoadmap'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import SubjectCard from '../components/SubjectCard'
import Text from '../components/Text'
import { getCurriculumYears } from '../data/curriculum'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function CurriculumPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.curriculum)

  const page = getPageContent(language).curriculum

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="content-section" aria-labelledby="curriculum-structure-title">
        <SectionHeading
          id="curriculum-structure-title"
          eyebrow={page.structure.eyebrow}
          title={page.structure.title}
          intro={page.structure.intro}
        />
        <ol className="structure-flow">
          {page.structure.levels.map((level, index) => (
            <li className="structure-step" key={level.id}>
              <span className="structure-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="structure-title">
                <Text value={level.title} />
              </h3>
              <p className="structure-text">
                <Text value={level.description} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section" aria-labelledby="subjects-title">
        <SectionHeading
          id="subjects-title"
          eyebrow={page.subjects.eyebrow}
          title={page.subjects.title}
          intro={page.subjects.intro}
        />
        <ul className="subject-grid subject-grid-featured">
          {page.subjects.items.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="roadmap-title">
        <SectionHeading
          id="roadmap-title"
          eyebrow={page.roadmap.eyebrow}
          title={page.roadmap.title}
          intro={page.roadmap.intro}
        />
        <CurriculumRoadmap years={getCurriculumYears(language)} note={page.roadmap.demoNote} />
      </section>

      <section className="page-section page-cta" aria-label={page.cta.label.text}>
        <p>
          <Text value={page.cta.text} />
        </p>
        <div className="page-cta-actions">
          <LocalizedLink className="button button-primary" to="/technologies">
            {messages.nav.technologies}
          </LocalizedLink>
          <LocalizedLink className="button button-secondary" to="/admission">
            {messages.nav.admission}
          </LocalizedLink>
        </div>
      </section>
    </>
  )
}
