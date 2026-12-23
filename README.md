# Gehan Malshan portfolio

React, TypeScript, Vite, and TanStack Router portfolio. The site is designed for easy content updates without changing the layout.

## Run locally

```bash
bun install
bun run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Update your details

- Edit `src/data/portfolio.ts` for the rotating hero headlines, introduction, education, projects, volunteering, email, social links, and CV path. The hero and footer social buttons become active when you add real links.
- Replace `public/Gehan-Malshan-CV-Template.pdf` with your finished CV, then set `cvPath` to its filename and `cvIsTemplate` to `false`.
- The hero uses `public/gehan-editorial.png`, a generated black-and-white cutout based on your supplied photo.
- For a project, set `placeholder: false` and add its live or repository URL. Add more objects to the `projects` array as needed.
- For volunteering, set `placeholder: false` and add entries under the appropriate category.

The current project and volunteering cards are clearly marked starters. Contact links remain hidden until real addresses are added.

## Build

```bash
bun run build
```

## PostHog analytics and session replay

The site includes PostHog pageview tracking for its TanStack Router pages, click events for projects and contact links, and session replay support with input values masked. PostHog loads separately from the main application bundle. Tracking stays off until both environment variables are present.

1. Create a PostHog project and copy its **project token** and **API host** from Project settings. Use the host for your project's region.
2. Copy `.env.example` to `.env.local` and replace the example values to test locally.
3. In the Vercel project, add `VITE_POSTHOG_PROJECT_TOKEN` and `VITE_POSTHOG_HOST` under **Settings → Environment Variables**, then redeploy. These `VITE_` values are included in the browser bundle; never use a personal API key here.
4. In PostHog project settings, enable **Record user sessions**. Review replay masking and recording rules before collecting replays.
5. Visit the deployed site, navigate to About and a project page, and check PostHog **Live events** for `$pageview`. Check **Session Replay** for the visit. The Web Analytics dashboard shows traffic and page paths.

The SDK does not record canvas or WebGL effects by default. Test traffic can be filtered from reports in PostHog.
