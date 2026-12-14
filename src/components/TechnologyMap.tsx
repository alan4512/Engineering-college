import { useState } from 'react'
import type { TechnologyCategory } from '../data/technologies'
import { useMessages } from '../i18n/messages'
import TechnologyIcon from './TechnologyIcon'
import Text from './Text'

const PANEL_ID = 'technology-panel'

export default function TechnologyMap({ categories }: { categories: TechnologyCategory[] }) {
  const messages = useMessages()
  const [selectedId, setSelectedId] = useState(categories[0]?.id)
  const current = categories.find((category) => category.id === selectedId)

  return (
    <div className="tech-map">
      <div className="tech-categories" role="group" aria-label={messages.technologies.categories}>
        {categories.map((category) => (
          <button
            key={category.id}
            className="tech-category"
            type="button"
            aria-pressed={category.id === selectedId}
            aria-controls={PANEL_ID}
            onClick={() => setSelectedId(category.id)}
          >
            <span className="tech-category-icon">
              <TechnologyIcon name={category.icon} />
            </span>
            <span className="tech-category-title">
              <Text value={category.title} />
            </span>
            <span className="tech-category-text">
              <Text value={category.description} />
            </span>
          </button>
        ))}
      </div>

      {/* The wrapper stays mounted so aria-controls always points at an element. */}
      <div id={PANEL_ID}>
        {current ? (
          <section key={current.id} className="tech-panel" aria-labelledby="technology-panel-title">
            <h3 className="tech-panel-title" id="technology-panel-title">
              <Text value={current.title} />
            </h3>
            <p className="tech-panel-text">
              <Text value={current.description} />
            </p>
            <ul className="tech-list" aria-label={messages.technologies.examples}>
              {current.examples.map((example) => (
                <li className="tech-item" key={example.id}>
                  <div className="tech-item-heading">
                    <span className="tech-item-icon">
                      <TechnologyIcon name={example.icon} />
                    </span>
                    <h4 className="tech-item-name">
                      <Text value={example.name} />
                    </h4>
                  </div>
                  <p className="tech-item-purpose">
                    <Text value={example.purpose} />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  )
}
