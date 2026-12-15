import { useId, useRef, useState } from 'react'
import type { FaqItem } from '../data/faq'
import { useLanguage } from '../i18n/LanguageContext'
import { languageOptions } from '../i18n/languages'
import type { Localized } from '../i18n/localize'
import { formatMessage, useMessages } from '../i18n/messages'
import Text from './Text'

type FaqAccordionProps = {
  items: Localized<FaqItem>[]
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const language = useLanguage()
  const messages = useMessages().faq
  const searchId = useId()
  const statusId = `${searchId}-status`
  const inputRef = useRef<HTMLInputElement>(null)
  const [openIds, setOpenIds] = useState<string[]>([])
  const [query, setQuery] = useState('')

  const locale = languageOptions[language].locale
  const normalize = (value: string) => value.toLocaleLowerCase(locale).replace(/\s+/g, ' ').trim()
  const needle = normalize(query)
  // Matches the texts that are shown, so a Russian fallback text is searchable too.
  const visibleItems = needle
    ? items.filter((item) =>
        normalize(`${item.question.text} ${item.answer.text}`).includes(needle),
      )
    : items

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id],
    )
  }

  function clearSearch() {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <>
      <div className="faq-search" role="search">
        <label className="faq-search-label" htmlFor={searchId}>
          {messages.searchLabel}
        </label>
        <div className="faq-search-control">
          <input
            ref={inputRef}
            id={searchId}
            className="faq-search-input"
            type="search"
            autoComplete="off"
            value={query}
            placeholder={messages.searchPlaceholder}
            aria-describedby={statusId}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && query) {
                event.preventDefault()
                setQuery('')
              }
            }}
          />
          {query ? (
            <button
              className="faq-search-clear"
              type="button"
              aria-label={messages.clear}
              onClick={clearSearch}
            >
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
        </div>
        <p id={statusId} className="faq-search-status" role="status">
          {needle
            ? visibleItems.length > 0
              ? formatMessage(messages.found, { count: visibleItems.length })
              : formatMessage(messages.empty, { query: query.trim() })
            : ''}
        </p>
      </div>

      <ul className="faq-list">
        {visibleItems.map((item) => {
          const isOpen = openIds.includes(item.id)
          const buttonId = `faq-question-${item.id}`
          const panelId = `faq-answer-${item.id}`

          return (
            <li className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.id}>
              <h3 className="faq-heading">
                <button
                  id={buttonId}
                  className="faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                >
                  <span>
                    <Text value={item.question} />
                  </span>
                  <span className="faq-icon" aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} className="faq-panel" role="region" aria-labelledby={buttonId}>
                <div className="faq-panel-inner">
                  <p className="faq-answer">
                    <Text value={item.answer} />
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
