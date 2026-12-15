import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { CODE_LINES_MAX, codeSnippets, type CodeSnippet } from '../data/codeSnippets'
import { useMessages } from '../i18n/messages'

/** Delays in milliseconds. Deleting is faster than typing; line breaks get a short extra pause. */
const TYPE_DELAY = 42
const TYPE_NEWLINE_DELAY = 170
const DELETE_DELAY = 20
const DELETE_NEWLINE_DELAY = 45
const START_DELAY = 350
const HOLD_DELAY = 2000

/** `typing` adds characters (and keeps the finished code for two seconds), `deleting` removes them one by one. */
type Phase = 'typing' | 'deleting'

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, inView] as const
}

function useDocumentVisible() {
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  return visible
}

/** Highlighted markup for the first `count` characters of a snippet. */
function renderTokens(snippet: CodeSnippet, count: number): ReactNode[] {
  const parts: ReactNode[] = []
  let used = 0

  for (let index = 0; index < snippet.tokens.length && used < count; index += 1) {
    const token = snippet.tokens[index]
    const text = token.text.slice(0, count - used)
    used += text.length
    parts.push(
      <span className={`token-${token.kind}`} key={index}>
        {text}
      </span>,
    )
  }

  return parts
}

/**
 * Editor-like window. `count` is the number of visible characters of the current snippet:
 * it grows by one while typing, stays for two seconds, then shrinks by one until the window is
 * empty and the next snippet starts. Nothing fades; the text itself is typed and deleted.
 * The shimmering border, soft light spots and slow colour shift are pure CSS and run (like the
 * typing loop) only while the window is on screen, the tab is visible and it is not paused.
 * With reduced motion the first snippet is shown complete and does not change.
 */
export default function CodeWindow() {
  const messages = useMessages().codeDemo
  const reduced = useReducedMotion()
  const documentVisible = useDocumentVisible()
  const [figureRef, inView] = useInView<HTMLElement>()
  const [paused, setPaused] = useState(false)
  const [snippetIndex, setSnippetIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')

  const running = !reduced && !paused && inView && documentVisible
  const snippet = codeSnippets[snippetIndex]
  const shownCount = reduced ? snippet.length : count

  useEffect(() => {
    if (!running) return

    let delay: number
    let step: () => void

    if (phase === 'typing' && count < snippet.length) {
      const lastTyped = snippet.code[count - 1]
      delay = count === 0 ? START_DELAY : lastTyped === '\n' ? TYPE_NEWLINE_DELAY : TYPE_DELAY
      step = () => setCount(count + 1)
    } else if (phase === 'typing') {
      delay = HOLD_DELAY
      step = () => setPhase('deleting')
    } else if (count > 0) {
      const lastTyped = snippet.code[count - 1]
      delay = lastTyped === '\n' ? DELETE_NEWLINE_DELAY : DELETE_DELAY
      step = () => setCount(count - 1)
    } else {
      // The window is empty: the next example starts at once.
      delay = 0
      step = () => {
        setSnippetIndex((snippetIndex + 1) % codeSnippets.length)
        setPhase('typing')
      }
    }

    const timer = window.setTimeout(step, delay)
    return () => window.clearTimeout(timer)
  }, [running, phase, count, snippet, snippetIndex])

  const visibleLines = snippet.code.slice(0, shownCount).split('\n').length
  const gutter = Array.from({ length: visibleLines }, (_, index) => index + 1).join('\n')
  const changing = running && !(phase === 'typing' && count === snippet.length)

  return (
    <div className={running ? 'code-stage is-live' : 'code-stage'}>
      <span className="code-aura" aria-hidden="true">
        <span className="code-aura-blue" />
        <span className="code-aura-violet" />
        <span className="code-aura-cyan" />
      </span>
      <figure
        className={running ? 'code-window is-live' : 'code-window'}
        ref={figureRef}
        data-phase={phase}
        style={{ '--code-lines': CODE_LINES_MAX } as CSSProperties}
      >
        <span className="code-glow code-glow-a" aria-hidden="true" />
        <span className="code-glow code-glow-b" aria-hidden="true" />
        <span className="code-glow code-glow-c" aria-hidden="true" />
        <div className="code-titlebar" aria-hidden="true">
          <span className="code-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="code-filename" key={snippet.id} translate="no">
            {snippet.fileName}
          </span>
        </div>
        <div className="code-body" aria-hidden="true" translate="no" lang="en">
          <pre className="code-gutter">{gutter}</pre>
          <pre className="code-content">
            <code>
              {renderTokens(snippet, shownCount)}
              {!reduced ? <span className={changing ? 'code-cursor is-active' : 'code-cursor'} /> : null}
            </code>
          </pre>
        </div>
        <figcaption className="code-caption">
          <span className="sr-only">{messages.description}</span>
          {!reduced ? (
            <button
              className="code-toggle"
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? messages.play : messages.pause}
            </button>
          ) : null}
        </figcaption>
      </figure>
    </div>
  )
}
