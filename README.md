# Cyborg — redesign

The cyborg7.com marketing site, rebuilt in Next.js. The base UI language comes from Highseat (warm neutrals, hairline borders, pill buttons, pastel tags, two-tone headings). The second pass borrows from Retell AI and ando.so: serif headlines, an oat hero panel, and editorial photos of real computer setups.

The story the landing tells: **humans, agents and computers are one team.** Computers are teammates with owners, agents range from basic to autonomous, big tasks fan out across machines and merge back, AI accounts are pooled with failover, sessions are watchable, Slack stays, and everything runs with permission.

**Live:** https://cyborg-redesign.vercel.app/v7 (the latest version)

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer and git.

```bash
git clone https://github.com/jorgelcch23/cyborg-redesign.git
cd cyborg-redesign
npm install
npm run dev
```

Then open **http://localhost:3000/v7**. The latest landing is `/v7`; `/v2` to `/v6` are earlier rounds kept for comparison.

```bash
npm run build            # every route prerenders as static
```

## Pages

| Route      | What it covers |
| ---------- | -------------- |
| `/`        | Hero (Mac mini photo + connected computers), agents it runs, product shot, Computers, Agents (autonomy dial), Orchestration, Accounts, Sessions, Slack + integrations, Permissions, Workspace bento, pricing, comparison, CTA |
| `/product` | 10 chapters (01 Computers → 10 Get started), reusing the same mockups |
| `/pricing` | Plans, bill estimator, what you pay for, enterprise, FAQ |
| `/v7`      | The latest round: app-matched mockups, the computers strip under the hero, six agents at work in the product shot, terminal and browser sessions side by side |

Docs, Blog, Changelog, Early access, Contact, Privacy and Terms link to the live cyborg7.com URLs (`src/lib/site.ts`).

## Structure

```
src/
  app/                 layout, pages, icon.svg, globals.css (design tokens in @theme)
  components/
    site/              announcement bar, header (+ mobile menu), footer, logo (traced from the official mark)
    ui/                Button, Tag, Section/TwoTone, Frame/Tile/BrowserChrome, people (avatars),
                       photo (setup photography), brand (agent + integration icons), Segmented
    home/              hero, works-with row, product shot, home sections
    mockups/           product UI, one file per idea:
                         hero-machine     photo card + connected computers
                         computers        photo carousel + fleet panel
                         autonomy         basic → autonomous dial
                         orchestration    task → orchestrator → workers on 4 computers → merged result
                         accounts         pooled Claude/Codex/API accounts with failover
                         slack-sync       the same channel in Slack and in Cyborg
                         access           owner request + access matrix
                         workspace, incident-terminal, bento-figures, control, machines, model-switcher, agent-roles
    pricing/           estimator, FAQ
  lib/                 site links, cn(), useInView / useReducedMotion
public/
  brands/, agents/     icons taken from cyborg7.com
  cyborg-mark.png      official mark
```

## Design tokens

Defined once in `src/app/globals.css`:

- Ink `#1a1815`, body `#423f3b`, muted `#6c6863`; surfaces `#ffffff` / `#fbfaf9` / `#f5f4f1`; oat `#f3f0ea`; borders `#e5e3df`
- Tag tones: green, amber, blue, violet, red, teal
- Type: **Newsreader** (serif, big headings via `font-serif`), Inter Tight (UI/display), Inter (body), Geist Mono (labels, code). To go back to a grotesk headline, change `font-serif` in `TwoTone` (`ui/section.tsx`) and the hero H1.

## Photos

- Setup photos (`ui/photo.tsx`) and avatars (`ui/people.tsx`) come from Unsplash under the free Unsplash License, served from their CDN at the width each slot needs.
- To use the team's own shoot, replace the IDs in `photos` with local files in `public/` and drop the loader.

## Notes

- All mockup data (Northwind, Ana, Apex, CYBORG-512, machine specs…) is illustrative.
- Animations start when scrolled into view and are skipped under `prefers-reduced-motion`.
