import { useLanguage } from '../../i18n/LanguageContext'
import { useMessages } from '../../i18n/messages'
import LocalizedLink from '../LocalizedLink'

export default function Footer() {
  const language = useLanguage()
  const messages = useMessages()

  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <LocalizedLink className="brand footer-brand" to="/">
          <span translate="no">Engineering College</span>
        </LocalizedLink>
        <p lang={language === 'en' ? undefined : 'en'}>Software Engineering — Engineering College</p>
      </div>
      <p>{messages.footer.project}</p>
      <LocalizedLink className="footer-link" to="/contacts">
        {messages.nav.contacts}
      </LocalizedLink>
    </footer>
  )
}
