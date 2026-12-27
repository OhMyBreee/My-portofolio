# Audio section

Read [hobbies.md](hobbies.md) first. Component: `src/components/hobbies/Audio.tsx`. Content: `hobbies.audio`.

## Look: glassmorphism

- Frosted translucent panels (`.glass`) over slow blurred colour, near-black into deep blue and violet. Light, large type.
- Layout: the "Now in my ears" gear card with a photo, five album covers with a glass caption, then a "Gear I have tried" disclosure.
- Glass only works if the panel can see the colour behind it. A parent with `filter` or `opacity` (such as `BlurFade`) breaks `backdrop-filter`, so never wrap a `.glass` panel in one. A cover and its caption may share a wrapper.
- Text on glass must keep WCAG AA contrast over the brightest part of the background.
- There is no 3D IEM. Bryan had it removed because it did not look good; do not bring it back.

## Bryan's gear

- **Current:** TINHIFI C3 MK II, Xinhs single crystal copper cable with mic, Spinfit Neo tips.
- **IEMs, earbuds and headphones tried:** KZ Castor, Simgot EW200, Simgot EW300, Tin Hifi C3 MK II, 7Hz Elua Ultra, Tin Hifi C1, Truthear Pure, Hidizs MP145, Tangzu Wan'er Red Lion SG2, Juzear Defiant, Moondrop Nicebuds, Sivga M260, Logitech G Pro X, Sony WH-1000XM5, Audio-Technica ATH-R50x, Sennheiser HD 600, FiiO JT7, Kinera Wyvern Black.
- **DACs tried:** Crinear Protocol Micro, Moondrop Echo, FiiO Snowsky Melody, EPZ TP45 Pro, iBasso DC04 Ultra.
- **Test tracks:** Iris Out (Kenshi Yonezu), Ano Yume o Nazotte (YOASOBI), Usseewa (Ado), 17-sai no Uta (yuika; Bryan wrote "7 sai no uta", so this title is an assumption), Jane Doe (Kenshi Yonezu).

"Tried" does not mean owned. Do not write reviews or opinions Bryan has not given.

## Pictures in `public/images/Audio/`

They look like manufacturer product shots. Bryan supplied them; confirm the usage rights before the site goes live.

- `C3MKII-2.webp`: the C3 MK II pair without cable on a grey surface. Used in the gear card.
- `TinHifiC3MkII.webp`: the pair with cable on a magazine page that also shows a person's face. Not used.
- `Aful-polar night.webp`: AFUL earbuds. Not used, and not in the gear lists above.
