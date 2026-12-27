# Hobbies page

Read this before changing `/hobbies`. Then read the file for the section you are touching:
[audio.md](audio.md), [anime.md](anime.md), [badminton.md](badminton.md), [slice-of-life.md](slice-of-life.md).

## Structure

- Page: `src/app/hobbies/page.tsx`. Sections: `src/components/hobbies/`. Content: `src/content/hobbies.ts`. Styles: `src/app/hobbies/hobbies.css`, loaded only on this page.
- Order: intro, Audio, Anime, Badminton, Slice of Life. Section ids: `#audio`, `#anime`, `#badminton`, `#slice-of-life`.
- Linked from the main navigation and the "Outside work" card in About.
- Links to this page turn prefetching off, so its large Japanese font does not load on the other pages.

## Design rules

- Each section has its own look and its own display type. **Never mix them:** no glass outside Audio, no halftone or ink panels outside Anime, no court lines outside Badminton, no paper or tape outside Slice of Life. Only the transitions may combine two looks.
- The intro uses the main site's style, so no single section owns the page.
- Each section sets `--focus`, so the focus outline stays visible on its background.

## Transitions (`Transitions.tsx`, `ShuttleTransition.tsx`)

Each band starts on the exact colour of the section above and ends on the exact colour of the one below. The colours are the `--h-*` variables in `hobbies.css`; change them there only.

1. Audio to Anime: blurred glass sharpens into halftone dots that grow into the white page.
2. Anime to Badminton: speed lines straighten into the court's sidelines. The end positions come from `COURT_LINES`, which the court also uses.
3. Badminton to Slice of Life: a shuttlecock drifts down as you scroll. It is hidden under reduced motion.

## Cover art

- Bryan asked for album and anime covers. They are copyrighted: keep them small (600px or less), credit the source on the page and link each one to it.
- Files: `public/images/covers/`. Songs come from Apple Music, anime from AniList. Match by exact title and look at the image before using it.
- No embedded players and no prices.

## Bryan's notes

- Outside work: badminton, chasing better headphones, collecting memes and negotiating with cats.
- Bryan's words may be lightly corrected but not extended. Do not write reasons or opinions for them.
