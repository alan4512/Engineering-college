import { useState } from 'react'
import FilterBar from '../components/FilterBar'
import NewsCard from '../components/NewsCard'
import PageIntro from '../components/PageIntro'
import { getNewsItems, type NewsType } from '../data/news'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

type NewsFilter = 'all' | NewsType

const LIST_ID = 'news-list'

export default function NewsPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.news)
  const [filter, setFilter] = useState<NewsFilter>('all')

  const page = getPageContent(language).news
  const items = getNewsItems(language).filter((item) => filter === 'all' || item.type === filter)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <FilterBar<NewsFilter>
          label={messages.news.filterLabel}
          selected={filter}
          onSelect={setFilter}
          controls={LIST_ID}
          options={[
            { value: 'all', label: messages.filters.all },
            { value: 'news', label: messages.news.filters.news },
            { value: 'event', label: messages.news.filters.event },
          ]}
        />
        <div id={LIST_ID} aria-live="polite">
          {items.length === 0 ? (
            <p className="filter-empty">{messages.news.empty}</p>
          ) : (
            <ul className="news-list">
              {items.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
