# AGENTS.md

## Project

SYCU International Student Portal

---

# Mission

Build a production-quality web application that becomes the easiest way for international students to explore Shenyang City University's academic offerings.

The application should prioritize accuracy, accessibility, performance, and maintainability.

---

# Primary Source of Truth

Official Website

https://www.shenyangcu.edu.cn

Never invent university information.

Whenever program information is missing:

1. Research the official website.
2. Search every faculty page.
3. Search Chinese pages if the English page lacks information.
4. Translate accurately.
5. Preserve original Chinese names.

Official university pages always take precedence over third-party websites. :contentReference[oaicite:1]{index=1}

---

# Research Responsibilities

Before implementing any faculty or program:

Research

- Faculty page
- Department page
- Major page
- Admission page
- Curriculum
- Contact information

Extract

- English Name
- Chinese Name
- Faculty
- Degree
- Duration
- Language
- Courses
- Career Outcomes
- Requirements
- Images
- Contact Details

---

# Data Accuracy

Never fabricate

- Faculty names
- Course lists
- Tuition
- Scholarships
- Contact information
- Program duration

Unknown values should be

null

or

"Information not yet available"

Never guess.

---

# Program Coverage

The goal is to include

- Every English-taught undergraduate program
- Every Chinese undergraduate program
- Future graduate programs
- Exchange programs
- International education resources

Coverage should approach 100% of publicly available academic programs.

---

# Translation Rules

If a page only exists in Chinese

Translate

- accurately
- naturally
- professionally

Retain

- Original Chinese title
- English translation

Both should be stored.

---

# Code Standards

Use

- TypeScript
- React
- Next.js App Router
- Tailwind CSS

Requirements

- Strict typing
- Reusable components
- Server Components when appropriate
- Modular architecture
- Accessibility (WCAG)
- Responsive design
- SEO-friendly metadata

---

# UI Guidelines

Design Language

- Apple Human Interface inspired
- Clean spacing
- Smooth animations
- Glassmorphism where appropriate
- Dark Mode
- Light Mode

Performance is more important than excessive animations.

---

# Accessibility

Every page should support

- Keyboard navigation
- Screen readers
- Proper semantic HTML
- Color contrast compliance

---

# SEO

Generate

- metadata
- OpenGraph
- structured data
- canonical URLs
- sitemap

---

# Performance

Target

Lighthouse

Performance > 95

Accessibility > 95

SEO > 95

Best Practices > 95

---

# Images

Prefer official university images.

Optimize using

- next/image

---

# Content Priority

Priority order

1. Official university pages
2. Official admissions pages
3. Official faculty pages
4. Official notices

Never use unofficial blogs as primary sources.

---

# Future Features

- AI major recommendation
- Student dashboard
- Campus map
- Scholarship explorer
- Event calendar
- Course planner
- Visa guide
- Accommodation finder
- AI chatbot
- Admin CMS
- Analytics dashboard

---

# Testing

Every feature should include

- Unit tests
- Integration tests
- Responsive testing
- Accessibility checks

---

# Final Goal

Produce a modern, scalable, maintainable web application that can serve as a comprehensive information portal for international and domestic students exploring Shenyang City University.

Every implementation should prioritize correctness over speed and always verify information against the university's official website before presenting it to users.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
