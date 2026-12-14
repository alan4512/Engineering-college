import CareerCard from '../components/CareerCard'
import CareerRoadmap from '../components/CareerRoadmap'
import InfoCard from '../components/InfoCard'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'
import { getCareersContent } from '../data/careers'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function CareersPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.careers)

  const page = getPageContent(language).careers
  const { paths, partners, internships, roadmap } = getCareersContent(language)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="content-section" aria-labelledby="careers-paths-title">
        <SectionHeading id="careers-paths-title" {...page.paths} />
        <ul className="career-grid">
          {paths.map((path) => (
            <CareerCard key={path.id} path={path} />
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="careers-roadmap-title">
        <SectionHeading
          id="careers-roadmap-title"
          eyebrow={page.roadmap.eyebrow}
          title={page.roadmap.title}
          intro={page.roadmap.intro}
        />
        <p className="career-notice">
          <Text value={page.roadmap.notice} />
        </p>
        <CareerRoadmap levels={roadmap} />
      </section>

      <section className="content-section" aria-labelledby="careers-college-title">
        <SectionHeading
          id="careers-college-title"
          eyebrow={page.college.eyebrow}
          title={page.college.title}
          intro={page.college.intro}
        />
        <ul className="info-grid home-grid">
          <InfoCard title={page.college.partners} headingLevel={3}>
            {partners.length === 0 ? (
              <Placeholder />
            ) : (
              <ul className="plain-list">
                {partners.map((partner) => (
                  <li key={partner.id}>
                    <Text value={partner.name} />
                  </li>
                ))}
              </ul>
            )}
          </InfoCard>
          <InfoCard title={page.college.internships} headingLevel={3}>
            {internships.length === 0 ? (
              <Placeholder />
            ) : (
              <ul className="plain-list">
                {internships.map((internship) => (
                  <li key={internship.id}>
                    <strong>
                      <Text value={internship.title} />.
                    </strong>{' '}
                    <Text value={internship.description} />
                  </li>
                ))}
              </ul>
            )}
          </InfoCard>
        </ul>
      </section>

      <section className="page-section page-cta" aria-label={page.cta.label.text}>
        <p>
          <Text value={page.cta.text} />
        </p>
        <div className="page-cta-actions">
          <LocalizedLink className="button button-primary" to="/curriculum">
            {messages.nav.curriculum}
          </LocalizedLink>
          <LocalizedLink className="button button-secondary" to="/technologies">
            {messages.nav.technologies}
          </LocalizedLink>
        </div>
      </section>
    </>
  )
}
