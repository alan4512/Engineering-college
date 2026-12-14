import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import TechnologyMap from '../components/TechnologyMap'
import Text from '../components/Text'
import { getPageContent } from '../data/pages'
import { getTechnologies } from '../data/technologies'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function TechnologiesPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.technologies)

  const page = getPageContent(language).technologies
  const { categories } = getTechnologies(language)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-labelledby="technology-map-title">
        <SectionHeading
          id="technology-map-title"
          eyebrow={page.map.eyebrow}
          title={page.map.title}
          intro={page.map.intro}
        />
        <p className="tech-notice">
          <Text value={page.map.notice} />
        </p>
        <TechnologyMap categories={categories} />
      </section>
    </>
  )
}
