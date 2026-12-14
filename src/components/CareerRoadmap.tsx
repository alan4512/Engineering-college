import { useState } from 'react'
import type { CareerLevel } from '../data/careers'
import type { LText, Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import Text from './Text'

const PANEL_ID = 'career-level-panel'

function CheckList({ title, items }: { title: string; items: LText[] }) {
  return (
    <div>
      <h4 className="career-subtitle">{title}</h4>
      <ul className="check-list">
        {items.map((item) => (
          <li key={item.text}>
            <Text value={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Three example career levels; choosing one shows its details (not an official programme). */
export default function CareerRoadmap({ levels }: { levels: Localized<CareerLevel>[] }) {
  const messages = useMessages()
  const [selectedId, setSelectedId] = useState(levels[0]?.id)
  const current = levels.find((level) => level.id === selectedId)

  return (
    <div className="career-roadmap">
      <div className="level-switcher" role="group" aria-label={messages.careers.levelSwitcher}>
        {levels.map((level, index) => (
          <button
            key={level.id}
            className="level-option"
            type="button"
            aria-pressed={level.id === selectedId}
            aria-controls={PANEL_ID}
            onClick={() => setSelectedId(level.id)}
          >
            <span className="level-number" aria-hidden="true">
              {index + 1}
            </span>
            <span lang="en">{level.title.text}</span>
          </button>
        ))}
      </div>

      {/* The wrapper stays mounted so aria-controls always points at an element. */}
      <div id={PANEL_ID}>
        {current ? (
          <section key={current.id} className="level-panel" aria-labelledby="career-level-title">
            <h3 className="career-title" id="career-level-title" lang="en">
              {current.title.text}
            </h3>
            <p className="career-description">
              <Text value={current.description} />
            </p>

            <div className="level-columns">
              <CheckList title={messages.careers.skills} items={current.skills} />
              <CheckList title={messages.careers.tasks} items={current.tasks} />
              <div>
                <h4 className="career-subtitle">{messages.careers.technologies}</h4>
                <ul className="chip-list">
                  {current.technologies.map((item) => (
                    <li className="chip chip-tech" key={item} lang="en">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}
