# Handoff: portfolio redesign (paused 12 Dec 2026)

Branch `claude/charming-feynman-cnc3uy`, draft PR #13. Nothing is merged; the live site (main) is unchanged.
Since 12 Dec (second session) the branch builds: `page.tsx` uses the new section order (see "Done since").

## Goal

Rebuild the homepage after https://playinteractive.it/en/: follow its structure and feel. Ichsan dropped
the old layout, fonts and colours (Newsreader/Archivo/Plex, ink on #eef2f8, blue accent, maroon Aksene).
Do not copy the reference's logo, text, images or exact pixel layouts. Native scrolling, no Lenis.

What the reference does: a full-screen video intro with a giant wordmark; a mono "label" column beside one
huge statement that inks in word by word as you scroll; selected work as big rounded image tiles (grey
until hover) with category and title in large thin capitals beside them; a pinned block where questions
fade in and out in one place; a pinned sideways skills track with a [1/4] counter and progress line; a
dark footer with a full-width wordmark; a minimal round monogram, light/dark toggle and a burger that
opens a full-screen menu; a cursor that grows into a "VIEW" label over work.

## Already on the branch

- `src/app/globals.css`: monochrome tokens (#121212 on white, grey #5f5f5f, accent #4433e8) with a
  dark theme (`:root[data-theme="dark"]`). The old variable names are mapped to the new tokens, so the
  project pages follow. Also thin pill buttons, the `.label-quote` mono label, global `:focus-visible`,
  `.sr-only`, and the `InkText` styles (progress variable `--inked`).
- `src/app/layout.tsx`: Outfit + DM Mono via `next/font`, plus a theme script that runs before first paint.
- `src/components/Nav.tsx`: round "i." monogram, theme toggle, resume button, and a full-screen menu on
  every screen size (focus trap, Esc closes it, page scroll locked, focus returns to the button).
- `src/components/IntroFilm.tsx`: pinned intro (220vh) with a giant "ichsan." that slides away as you
  scroll, and the h1 taking its place. Footage is set in `src/lib/film.ts`; `ready: false` shows a dark
  backdrop until a clip is added. It has a pause button and a credit line.
- `src/components/About.tsx`: the hero intro paragraph as a big statement that inks in as you scroll
  (`InkText`), then the portrait (grey until hover), the About copy, the three highlight stats and buttons.
- `src/lib/usePinProgress.ts`: `usePinEnabled` and `usePinProgress` hooks for the pinned scroll sections.
- Experience, Volunteer, Education and Skills already use ruled lists and the `--section-title` scale;
  their colours follow the new tokens.
- Leftovers from the first pass, to replace or delete: `CityFilm`, `Chapters` (sideways version),
  `ProjectsTeaser` (staggered tiles), the `ichsan.` wordmark in `Contact`.

## Done since

- `page.tsx` in the new order; Hero, Highlights, CityFilm and ProjectsTeaser deleted. Experience is id `experience`.
- `WorkGroup` (two groups: Dango Board + Dango Studio as `#projects`, then Finny + MyWallet): first pass of
  to-do 2. Still to judge with a real mouse: the grey layer (headless Chrome reports no hover).
- `Chapters` rewritten as the pinned, fade-in-place version (to-do 3). `AboutTrack` is the old sideways track,
  now for `aboutCards`, with a [1/4] counter.
- Colour: Ichsan found the monochrome unappealing and picked **bold indigo** from three options: ink #14123a
  on white, accent/band #4433e8, tinted tiles #eeecff; chapters sit on an indigo band (`data-band`), every
  other "what I bring" card is indigo, and work tiles show in full colour (grey layer removed).
- Intro footage (to-do 6) is in: 9 s of "Aerial view of Jakarta, 4 July 2024" by Jeromi Mikhael (CC0), 720p
  source, from 1:40. The MRT clip was portrait only, so it was not used.
- `LogoStrip` runs company *names*; swapping in logos is still to-do 4.

## To do

1. Rewrite `src/app/page.tsx` in this order: IntroFilm, About, running-text logo strip, work group 1,
   chapters, work group 2, a pinned sideways track of the four `aboutCards` with a [1/4] counter,
   Experience (id `experience`), Aksene, Education, Volunteer, Skills, Contact. Delete the old `Hero`,
   `Highlights`, `CityFilm` and `ProjectsTeaser` once nothing imports them.
2. Work blocks: each project gets large tiles (its mockup render plus two gallery shots), with role and
   title in large type beside it, sides alternating, "View case" on the cursor
   (`data-cursor="view" data-cursor-label="View case"`), and a grey layer over the tiles that fades on
   hover (opacity only).
3. Chapters: "The journey, in five chapters" pinned in the centre, with each chapter fading in and out in
   the same spot. Plain list with reduced motion. Tabbing to the "Let's talk" link must bring it on screen.
4. Logos as a running-text marquee: Artajasa/Nusacita, GoTo/Tokopedia, Mekari, Mamikos, Paragon,
   Outlier, tiket.com, PwC, Accenture, Bank Indonesia, RCTI+, Agate. Draw them in the ink colour
   (CSS mask over `currentColor`) so they switch with dark mode; pause on hover; still with reduced
   motion. Also put the product logos on the work blocks (Dango Board, Dango Studio, Finny). The 21st logo
   library has none of these; fetch each from the company's own site.
5. Footer: dark band with the "Let's build the next chapter together" heading, contact links, and a
   full-width "ichsan." wordmark sized so it never overflows at 320px.
6. Footage: Wikimedia Commons, "Inside Jakarta MRT train" (CC BY 4.0, portrait 1080×1920, 80 s) or
   "Aerial view of Jakarta, 4 July 2024" (licence not yet checked). Wikimedia returned 429 for every
   download from the last container. Trim to 8–10 s, muted; save 1280 and 720 MP4s plus a poster in
   `public/assets/film/`; fill in the author and source URL in `src/lib/film.ts` and set `ready: true`.

## Rules

- Keep every fact and all copy in `src/lib/data.ts` and `src/lib/projects.ts`; ask before changing
  factual copy.
- WCAG AA contrast, visible focus rings, 24px tap targets, reduced-motion fallbacks, no sideways scroll
  at 320–390px, transform/opacity-only animation.
- File and image paths go through `asset()` in `src/lib/config.ts`; images are unoptimized, so size them
  for their slot.
- Build with `GITHUB_PAGES=1 npx next build` (output in `out/`). Ignore Vercel's "Account is blocked"
  checks.
- Post desktop (1440) and phone (390) screenshots on PR #13. Don't merge until Ichsan says "deploy it".
- PR #10 (audit-fixes) is still an open draft and touches many of the same files.
