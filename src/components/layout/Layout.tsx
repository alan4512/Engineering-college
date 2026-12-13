import { useEffect, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { stripLanguage } from '../../i18n/languages'
import { useMessages } from '../../i18n/messages'
import BackToTop from './BackToTop'
import Breadcrumbs from './Breadcrumbs'
import Footer from './Footer'
import Header from './Header'

type LayoutProps = {
  children?: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation()
  const pagePath = stripLanguage(pathname)
  const messages = useMessages()

  // A new page starts at the top; switching only the language keeps the position.
  useEffect(() => {
    if (hash) {
      // Links such as /ru/#faq: scroll to the target once the page has rendered.
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pagePath, hash])

  return (
    <>
      <a className="skip-link" href="#main-content">
        {messages.skipLink}
      </a>

      <div className="site-shell">
        <Header />
        <main className="page-main" id="main-content" tabIndex={-1}>
          {children ?? (
            <>
              <Breadcrumbs />
              <Outlet />
            </>
          )}
        </main>
        <Footer />
      </div>

      <BackToTop />
    </>
  )
}
