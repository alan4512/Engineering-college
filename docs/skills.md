# AI Skills in Engineering College

This document describes the three project-local GitHub Copilot skills used in Engineering College. The descriptions below are written for this project and are not copied from the original skill files.

## Installed Skills

### frontend-design

- **Source:** [anthropics/skills](https://github.com/anthropics/skills), `skills/frontend-design`
- **skills.sh:** [https://www.skills.sh/anthropics/skills/frontend-design](https://www.skills.sh/anthropics/skills/frontend-design)
- **Author:** Anthropic
- **What it does:** Helps shape a distinctive interface by guiding visual direction, typography, layout, responsive behavior, accessibility, and user-facing language.
- **When it triggers:** Use it when creating a page or refreshing an existing interface, especially when making decisions about visual identity, hierarchy, content, and responsive presentation.
- **Scripts:** No. The checked source does not contain a `scripts/` directory.

#### Before

![Before](img/before.png)

#### After

![After](img/after.png)

### vercel-react-best-practices

- **Source:** [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), `skills/react-best-practices`
- **skills.sh:** [https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices](https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices)
- **Author:** Vercel
- **What it does:** Provides practical guidance for keeping React code efficient and maintainable, including rendering behavior, data work, and bundle size.
- **When it triggers:** Use it when implementing or reviewing React components, changing data flows, or investigating avoidable rendering and loading costs.
- **Scripts:** No. The checked source does not contain a `scripts/` directory.

### web-design-guidelines

- **Source:** [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), `skills/web-design-guidelines`
- **skills.sh:** [https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines)
- **Author:** Vercel
- **What it does:** Provides a structured way to inspect an interface for accessibility, interaction, content, and responsive-design issues.
- **When it triggers:** Use it when reviewing a page or component for accessibility, usability, or alignment with web interface conventions.
- **Scripts:** No. The checked source does not contain a `scripts/` directory.

## Verification

- All three original `SKILL.md` files have been restored from their stated upstream repositories.
- Each local `SKILL.md` SHA-256 matches its corresponding checked source.
- Missing files: **0**
- Extra files: **0**
- Hash mismatches: **0**
- The AI agent read and applied these skills while analyzing Engineering College: `frontend-design` informed the homepage design, `vercel-react-best-practices` informed the `App.tsx` review, and `web-design-guidelines` informed the accessibility and usability review.
- No skill scripts were found or executed.
