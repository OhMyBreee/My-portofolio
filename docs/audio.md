# Audio section

Read [hobbies.md](hobbies.md) first. Component: `src/components/hobbies/Audio.tsx`. Content: `hobbies.audio`.

## Look: liquid glass

- Glass over slow ember light on the site's near-black.
- `LiquidGlass` is modelled on Apple's Liquid Glass. Its rim bends what is behind it, and a highlight on the edge follows the pointer. The bending uses an SVG filter as `backdrop-filter`, which only Chromium supports; it is added after mount, and other browsers keep the frosted version from `.glass`.
- Glass only works if it can see what is behind it. A parent with `filter` or `opacity` (such as `BlurFade`) breaks `backdrop-filter`, so never wrap glass in one.
- Text on glass must keep WCAG AA contrast over the brightest thing that can pass behind it, including the dock over the cream section.
- `SongShelf`: the active cover unfolds and lights the room. Covers open in YouTube Music.
- `GearShelf`: gear filtered by kind, each with a small picture.
- There is no 3D IEM. Bryan had it removed because it did not look good; do not bring it back.

## Bryan's gear

- **Current:** TINHIFI C3 MK II, Xinhs single crystal copper cable with mic, Spinfit Neo tips.
- **IEMs, earbuds and headphones tried:** KZ Castor, Simgot EW200, Simgot EW300, Tin Hifi C3 MK II, 7Hz Elua Ultra, Tin Hifi C1, Truthear Pure, Hidizs MP145, Tangzu Wan'er Red Lion SG2, Juzear Defiant, Moondrop Nicebuds, Sivga M260, AFUL Polar Night, Logitech G Pro X, Sony WH-1000XM5, Audio-Technica ATH-R50x, Sennheiser HD 600, FiiO JT7, Kinera Wyvern Black.
- **DACs tried:** Crinear Protocol Micro, Moondrop Echo, FiiO Snowsky Melody, EPZ TP45 Pro, iBasso DC04 Ultra.
- **Test tracks:** Iris Out (Kenshi Yonezu), Ano Yume o Nazotte (YOASOBI), Usseewa (Ado), 17-sai no Uta (yuika; Bryan wrote "7 sai no uta", so this title is an assumption), Jane Doe (Kenshi Yonezu).

"Tried" does not mean owned. Do not write reviews or opinions Bryan has not given.

## Pictures in `public/images/Audio/`

They look like manufacturer product shots. Bryan supplied them; confirm the usage rights before the site goes live.

- `C3MKII-2.webp`: the C3 MK II pair without cable on a grey surface. Used in the gear card.
- `TinHifiC3MkII.webp`: the pair with cable on a magazine page that also shows a person's face. Not used.
- `Aful-polar night.webp`: AFUL Polar Night earbuds. The small copy in `gear/` comes from it.

## Pictures in `public/images/gear/`

400px product photos from retailers, makers and reviews, matched to each model by eye. They belong to their rights holders. The EPZ TP45 Pro has none, because no source was found; its tile shows the name.
