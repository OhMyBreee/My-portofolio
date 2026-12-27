/**
 * Content for the /hobbies page. Everything here comes from Bryan; see docs/hobbies.md.
 * `jp` holds the original Japanese title.
 */
export type Song = { title: string; artist: string; cover: string; href: string };
export type Gear = { name: string; image?: string };
export type GearGroup = { label: string; items: Gear[] };
export type Show = { title: string; jp: string; note?: string; cover: string; href: string };
export type Photo = { caption: string; src: string; alt: string; width: number; height: number };

export const hobbies = {
  intro:
    "Badminton, chasing better headphones, collecting memes and negotiating with cats. Plus a lot of anime, Japanese music and games.",

  audio: {
    model: "TINHIFI C3 MK II",
    photo: {
      src: "/images/Audio/C3MKII-2.webp",
      alt: "A pair of glossy black TINHIFI C3 MK II earphones with a gold logo and silver star details, on a grey surface.",
    },
    setup: [
      { label: "Cable", value: "Xinhs single crystal copper, with mic" },
      { label: "Ear tips", value: "Spinfit Neo" },
      { label: "Also in the kit", value: "Crinear Protocol Micro" },
    ],
    songs: [
      {
        title: "IRIS OUT",
        artist: "Kenshi Yonezu",
        cover: "/images/covers/iris-out.webp",
        href: "https://music.youtube.com/watch?v=LmZD-TU96q4",
      },
      {
        title: "Usseewa",
        artist: "Ado",
        cover: "/images/covers/usseewa.webp",
        href: "https://music.youtube.com/watch?v=Qp3b-RXtz4w",
      },
      {
        title: "Ano Yume o Nazotte",
        artist: "YOASOBI",
        cover: "/images/covers/ano-yume.webp",
        href: "https://music.youtube.com/watch?v=sAuEeM_6zpk",
      },
      {
        title: "17-sai no Uta",
        artist: "yuika",
        cover: "/images/covers/17-sai.webp",
        href: "https://music.youtube.com/watch?v=TLvMXOEXi_k",
      },
      {
        title: "JANE DOE",
        artist: "Kenshi Yonezu, Hikaru Utada",
        cover: "/images/covers/jane-doe.webp",
        href: "https://music.youtube.com/watch?v=sPLqsLsooJY",
      },
    ] satisfies Song[],
    /** Gear without an `image` shows its name on the tile. */
    tried: [
      {
        label: "IEMs",
        items: [
          { name: "KZ Castor", image: "/images/gear/kz-castor.webp" },
          { name: "Simgot EW200", image: "/images/gear/simgot-ew200.webp" },
          { name: "Simgot EW300", image: "/images/gear/simgot-ew300.webp" },
          { name: "TINHIFI C3 MK II", image: "/images/gear/tinhifi-c3-mk-ii.webp" },
          { name: "TINHIFI C1", image: "/images/gear/tinhifi-c1.webp" },
          { name: "7Hz Elua Ultra", image: "/images/gear/7hz-elua-ultra.webp" },
          { name: "Truthear Pure", image: "/images/gear/truthear-pure.webp" },
          { name: "Hidizs MP145", image: "/images/gear/hidizs-mp145.webp" },
          { name: "Tangzu Wan'er Red Lion SG2", image: "/images/gear/tangzu-waner-red-lion.webp" },
          { name: "Juzear Defiant", image: "/images/gear/juzear-defiant.webp" },
          { name: "Kinera Wyvern Black", image: "/images/gear/kinera-wyvern-black.webp" },
        ],
      },
      {
        label: "Headphones",
        items: [
          { name: "Sennheiser HD 600", image: "/images/gear/sennheiser-hd-600.webp" },
          { name: "Audio-Technica ATH-R50x", image: "/images/gear/audio-technica-ath-r50x.webp" },
          { name: "FiiO JT7", image: "/images/gear/fiio-jt7.webp" },
          { name: "Sony WH-1000XM5", image: "/images/gear/sony-wh-1000xm5.webp" },
          { name: "Logitech G Pro X", image: "/images/gear/logitech-g-pro-x.webp" },
        ],
      },
      {
        label: "Earbuds",
        items: [
          { name: "AFUL Polar Night", image: "/images/gear/aful-polar-night.webp" },
          { name: "Moondrop Nicebuds", image: "/images/gear/moondrop-nicebuds.webp" },
          { name: "Sivga M260", image: "/images/gear/sivga-m260.webp" },
        ],
      },
      {
        label: "DACs",
        items: [
          { name: "Crinear Protocol Micro", image: "/images/gear/crinear-protocol-micro.webp" },
          { name: "Moondrop Echo", image: "/images/gear/moondrop-echo.webp" },
          { name: "FiiO Snowsky Melody", image: "/images/gear/fiio-snowsky-melody.webp" },
          { name: "iBasso DC04 Ultra", image: "/images/gear/ibasso-dc04-ultra.webp" },
          { name: "EPZ TP45 Pro", image : "/images/gear/EPZ TP35 PRO.jpg" },
        ],
      },
    ] satisfies GearGroup[],
  },

  /** Five series: the first gets the large panel. */
  anime: [
    {
      title: "Your Lie in April",
      jp: "四月は君の嘘",
      note: "Amazing, touching storytelling.",
      cover: "/images/covers/your-lie-in-april.webp",
      href: "https://anilist.co/anime/20665",
    },
    {
      title: "Frieren: Beyond Journey's End",
      jp: "葬送のフリーレン",
      cover: "/images/covers/frieren.webp",
      href: "https://anilist.co/anime/154587",
    },
    {
      title: "Naruto",
      jp: "ナルト",
      note: "The flashbacks.",
      cover: "/images/covers/naruto.webp",
      href: "https://anilist.co/anime/20",
    },
    {
      title: "Overlord",
      jp: "オーバーロード",
      cover: "/images/covers/overlord.webp",
      href: "https://anilist.co/anime/20832",
    },
    {
      title: "Shangri-La Frontier",
      jp: "シャングリラ・フロンティア",
      cover: "/images/covers/shangri-la-frontier.webp",
      href: "https://anilist.co/anime/151970",
    },
  ] satisfies Show[],

  /** Three films: the first gets the large panel on phones. */
  films: [
    {
      title: "Weathering with You",
      jp: "天気の子",
      note: "Touching. It tells the story of rain dolls.",
      cover: "/images/covers/weathering-with-you.webp",
      href: "https://anilist.co/anime/106286",
    },
    {
      title: "Your Name",
      jp: "君の名は。",
      cover: "/images/covers/your-name.webp",
      href: "https://anilist.co/anime/21519",
    },
    {
      title: "Spirited Away",
      jp: "千と千尋の神隠し",
      cover: "/images/covers/spirited-away.webp",
      href: "https://anilist.co/anime/199",
    },
  ] satisfies Show[],

  badminton: {
    photo: {
      src: "/images/badminton.jpeg",
      alt: "Fourteen people posing in two rows in front of the net on a green indoor badminton court, some holding rackets.",
      width: 4080,
      height: 2296,
    } satisfies Omit<Photo, "caption">,
    racket: "Astrox 77 Play",
    string: "Exbolt 66 Ultimax",
    tension: ["26", "27"],
  },

  life: {
    photos: [
      {
        caption: "Negotiating with cats",
        src: "/images/cat.jpeg",
        alt: "A young ginger cat sitting against a textured wall in the sun, head tilted.",
        width: 1200,
        height: 1600,
      },
      {
        caption: "Canelés, Kaori's favourite in Your Lie in April",
        src: "/images/canele.jpeg",
        alt: "Dark caramelised canelés on a bakery tray, with a handwritten Classic Canelé label.",
        width: 3120,
        height: 4160,
      },
    ] satisfies Photo[],
  },
};
