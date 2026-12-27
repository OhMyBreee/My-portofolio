/**
 * Content for the /hobbies page. Everything here comes from Bryan; see docs/hobbies.md.
 * `jp` holds the original Japanese title.
 */
export type Song = { title: string; artist: string; cover: string; href: string };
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
        href: "https://music.apple.com/us/album/iris-out/1837658528?i=1837658529",
      },
      {
        title: "Usseewa",
        artist: "Ado",
        cover: "/images/covers/usseewa.webp",
        href: "https://music.apple.com/us/album/usseewa/1535123741?i=1535123742",
      },
      {
        title: "Ano Yume o Nazotte",
        artist: "YOASOBI",
        cover: "/images/covers/ano-yume.webp",
        href: "https://music.apple.com/us/album/ano-yume-wo-nazotte/1494399110?i=1494399118",
      },
      {
        title: "17-sai no Uta",
        artist: "yuika",
        cover: "/images/covers/17-sai.webp",
        href: "https://music.apple.com/jp/album/1624492323?i=1624492730",
      },
      {
        title: "JANE DOE",
        artist: "Kenshi Yonezu, Hikaru Utada",
        cover: "/images/covers/jane-doe.webp",
        href: "https://music.apple.com/us/album/jane-doe/1840081735?i=1840081736",
      },
    ] satisfies Song[],
    tried: [
      {
        label: "IEMs, earbuds and headphones",
        items: [
          "KZ Castor",
          "Simgot EW200",
          "Simgot EW300",
          "TINHIFI C3 MK II",
          "7Hz Elua Ultra",
          "TINHIFI C1",
          "Truthear Pure",
          "Hidizs MP145",
          "Tangzu Wan'er Red Lion SG2",
          "Juzear Defiant",
          "Moondrop Nicebuds",
          "Sivga M260",
          "Logitech G Pro X",
          "Sony WH-1000XM5",
          "Audio-Technica ATH-R50x",
          "Sennheiser HD 600",
          "FiiO JT7",
          "Kinera Wyvern Black",
        ],
      },
      {
        label: "DACs",
        items: [
          "Crinear Protocol Micro",
          "Moondrop Echo",
          "FiiO Snowsky Melody",
          "EPZ TP45 Pro",
          "iBasso DC04 Ultra",
        ],
      },
    ],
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
    memes: "And the meme collection? Still growing.",
    games: ["Pokémon", "Genshin Impact"],
  },
};
