import { useEffect } from 'react'

const SITE_NAME = 'Engineering College'

/** Sets the browser tab title, for example "Учебный план · Engineering College". */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME
  }, [title])
}
