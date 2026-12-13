import ContactForm from '../components/ContactForm'
import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function ContactsPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.contacts)

  const page = getPageContent(language).contacts

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <ul className="info-grid">
          <InfoCard title={messages.contacts.address}>
            <Placeholder />
          </InfoCard>
          <InfoCard title={messages.contacts.map}>
            <div className="map-placeholder" role="img" aria-label={messages.contacts.mapLabel}>
              <Placeholder />
            </div>
          </InfoCard>
        </ul>
      </section>

      <section className="page-section">
        <ContactForm />
      </section>
    </>
  )
}
