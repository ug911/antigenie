# AntiGenie — Wise Project Showcase

A showcase platform for internal tools and products built by the [wise.live](https://www.wise.live) engineering team.

## About

AntiGenie is a browseable directory of projects built at Wise — covering EdTech, AI, HR tooling, integrations, and internal operations. Each project has a detail page with a description, rationale, and tech stack.

## Projects

| Project | Category | Status |
|---|---|---|
| AI Session Summary | EdTech / AI | Live |
| AI Proctored System | EdTech / AI | Live |
| Coding Labs | EdTech / Dev Tools | Live |
| MeetingBot | AI / Productivity | Beta |
| Anti-Recruiter | HR / B2B | Live |
| AI Website Builder | AI / Productivity | Live |
| GHL Integration | Integrations | Live |
| PDF Annotator | EdTech / Productivity | Live |
| Wise DevAPI UI | Internal / Dev Tools | Live |
| Wise Staff Tool | Internal | Live |
| Wise Pricing Calculator | Marketing / Utilities | Live |

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) — dev server and bundler
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- [Framer Motion](https://www.framer.com/motion/) — animations
- [Lucide React](https://lucide.dev/) — icons

## Development

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview production build
```

## Adding or Updating a Project

All project data lives in [`src/data/app.ts`](./src/data/app.ts). Each entry follows the `AppTool` interface:

```ts
{
  id: string;           // URL slug, e.g. "coding-labs"
  name: string;
  tagline: string;
  description: string;
  whyItExists: string;
  category: string;
  status: "Live" | "Beta" | "Coming Soon";
  featured?: boolean;   // shows on homepage (keep to ~4)
  techStack?: string[]; // rendered as badge pills on detail page
  url?: string;         // enables the "Launch App" button
}
```

---

[wise.live](https://www.wise.live) · [Contact](https://www.wise.live/contact/)
