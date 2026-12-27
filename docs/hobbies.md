# Hobbies page

Read this before changing `/hobbies`. Then read the file for the section you are touching:
[audio.md](audio.md), [anime.md](anime.md), [badminton.md](badminton.md), [slice-of-life.md](slice-of-life.md).

## Structure

- Page: `src/app/hobbies/page.tsx`. Sections: `src/components/hobbies/`. Content: `src/content/hobbies.ts`. Styles: `src/app/hobbies/hobbies.css`, loaded only on this page.
- Order: intro, Audio, Anime, Badminton, Slice of Life. Section ids: `#audio`, `#anime`, `#badminton`, `#slice-of-life`.
- Linked from the main navigation and the "Outside work" card in About. Those links turn prefetching off, so the page's styles do not load unused elsewhere.
- `SectionDock` is the floating tab bar. It is the page's only section navigation.

## Design rules

- **One palette:** the portfolio's near-black, cream and orange. The colours are the `--h-*` variables in `hobbies.css`. Other colours come only from pictures.
- **One display family, four voices:** Archivo's width and weight change per section. Audio is thin and wide, Anime black and expanded, Badminton black and condensed, Slice of Life semibold at normal width.
- **Four materials, never mixed:** glass is Audio's, ink and halftone Anime's, court lines Badminton's, tape Slice of Life's. The dock is the one piece of glass outside Audio. Only the transitions may combine two looks.
- Each section sets `--focus`, so the focus outline stays visible on its background.
- Everything interactive must also work by keyboard and touch, and hold still under reduced motion. Hints that need a mouse are hidden on touch screens.

## Transitions (`Transitions.tsx`, `ShuttleTransition.tsx`)

Each band starts on the exact colour of the section above and ends on the exact colour of the one below.

1. Audio to Anime: blurred glass sharpens into halftone dots that grow into the cream page.
2. Anime to Badminton: speed lines straighten into the court's sidelines. The end positions come from `COURT_LINES`, which the court also uses.
3. Badminton to Slice of Life: a shuttlecock drifts down as you scroll. It is hidden under reduced motion.

## Cover art

- Bryan asked for album and anime covers. They are copyrighted: keep them small (600px or less) and credit them on the page.
- Files: `public/images/covers/`. Song artwork came from Apple Music and links to the song on YouTube Music. Anime covers come from AniList and link there. Match by exact title and look at the image before using it.
- No embedded players and no prices.

## Bryan's notes

- Outside work: badminton, chasing better headphones, collecting memes and negotiating with cats.
- Bryan's words may be lightly corrected but not extended. Do not write reasons or opinions for them.
