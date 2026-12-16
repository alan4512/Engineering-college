import type { ReactNode } from 'react'

const SHAPES: Record<string, ReactNode> = {
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="3" y="16" width="6" height="5" rx="1" />
      <rect x="15" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </>
  ),
  tools: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  design: (
    <>
      <path d="m4 20 1-4L16 5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" />
      <path d="m14 7 3 3" />
    </>
  ),
  html: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  css: (
    <>
      <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />
      <path d="M9 14a3 3 0 0 0 3 3" />
    </>
  ),
  javascript: <path d="M9 4H8a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h1M15 4h1a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-1" />,
  typescript: (
    <>
      <path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  react: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="3.5" />
    </>
  ),
  nodejs: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),
  python: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  java: <path d="M4 21h16M6 21V4h9v17M15 9h3v12M9 8h3M9 12h3M9 16h3" />,
  csharp: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />,
  rest: <path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" />,
  kotlin: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <path d="m10.5 9-2 3 2 3M13.5 9l2 3-2 3" />
    </>
  ),
  swift: <path d="M13 3 5 13h6l-1 8 9-11h-6l0-7Z" />,
  flutter: (
    <>
      <rect x="3" y="3" width="12" height="18" rx="2" />
      <rect x="15" y="9" width="6" height="12" rx="1.5" />
      <path d="M8 18h2" />
    </>
  ),
  'react-native': (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <rect x="9" y="7" width="6" height="4" rx="1" />
      <rect x="9" y="13" width="6" height="4" rx="1" />
    </>
  ),
  sql: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3M5 12c0 1.7 3.1 3 7 3M19 6v4" />
      <circle cx="17" cy="16" r="3" />
      <path d="m19.2 18.2 2 2" />
    </>
  ),
  postgresql: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 10c0 1.7 3.1 3 7 3s7-1.3 7-3M5 14c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  mysql: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M10 10v10" />
    </>
  ),
  mongodb: <path d="M6 3h8l4 4v14H6V3ZM14 3v4h4M9 12h6M11 16h4" />,
  git: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <path d="M6 8.5v7M18 10.5c0 4-6 3.5-11 6" />
    </>
  ),
  github: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5M17.5 14.5c2.1.7 3.5 2.8 3.5 5.5" />
    </>
  ),
  docker: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9" />,
  linux: (
    <>
      <rect x="3" y="3" width="18" height="13" rx="2" />
      <path d="M9 21h6M12 16v5m-5-13 3 2.5L7 13M13 13h4" />
    </>
  ),
  cicd: <path d="M20 11a8 8 0 0 0-14-4.5L4 9m0-5v5h5M4 13a8 8 0 0 0 14 4.5l2-2.5m0 5v-5h-5" />,
  figma: (
    <>
      <path d="m12 3 6 9-3 6H9l-3-6 6-9ZM12 3v7M9 21h6" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  wireframes: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 8h18M9 8v13M12 12h6M12 16h4" />
    </>
  ),
  prototyping: <path d="m10 10 10 4-4.5 1.5L14 20l-4-10ZM10 3v3M3 10h3M5 5l2 2M15 5l-2 2M5 15l2-2" />,
  usability: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
}

/** Decorative line icon; the category or technology name is always shown next to it (NFR-06). */
export default function TechnologyIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {SHAPES[name] ?? SHAPES.tools}
    </svg>
  )
}
