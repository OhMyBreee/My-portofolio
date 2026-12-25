/**
 * Content for the /hobbies page. Everything here comes from Bryan.
 * `jp` holds the original Japanese title, shown as decoration.
 */
export type Title = { title: string; jp?: string; note?: string };

export const hobbies = {
  intro:
    "Badminton, chasing better headphones, collecting memes and negotiating with cats. Plus a lot of anime, Japanese music and games.",

  audio: {
    model: "TINHIFI C3 MK II",
    setup: [
      { label: "IEM", value: "TINHIFI C3 MK II" },
      { label: "Cable", value: "Xinhs single crystal copper, with mic" },
      { label: "Ear tips", value: "Spinfit Neo" },
      { label: "Also in the kit", value: "Crinear Protocol Micro" },
    ],
    artists: [
      { title: "Joe Hisaishi", jp: "久石譲" },
      { title: "Ado", jp: "アド" },
      { title: "Kenshi Yonezu", jp: "米津玄師" },
      { title: "YOASOBI", jp: "ヨアソビ" },
    ] satisfies Title[],
  },

  anime: [
    { title: "Frieren: Beyond Journey's End", jp: "葬送のフリーレン" },
    { title: "Overlord", jp: "オーバーロード" },
    { title: "Naruto", jp: "ナルト" },
    { title: "Shangri-La Frontier", jp: "シャングリラ・フロンティア" },
    { title: "Your Lie in April", jp: "四月は君の嘘" },
  ] satisfies Title[],

  films: [
    { title: "Your Name", jp: "君の名は。", note: "Makoto Shinkai" },
    { title: "Weathering with You", jp: "天気の子", note: "Makoto Shinkai" },
    { title: "Spirited Away", jp: "千と千尋の神隠し", note: "Studio Ghibli, music by Joe Hisaishi" },
  ] satisfies Title[],

  games: [
    { title: "Pokémon", jp: "ポケモン" },
    { title: "Genshin Impact", jp: "原神" },
  ] satisfies Title[],

  life: [
    {
      title: "Badminton",
      jp: "バドミントン",
      src: "/images/badminton.jpeg",
      alt: "About seventeen friends posing together on a green indoor badminton court, some holding rackets.",
      width: 4080,
      height: 2296,
    },
    {
      title: "Negotiating with cats",
      jp: "ねこ",
      src: "/images/cat.jpeg",
      alt: "A young ginger cat sitting against a textured wall in the sun, head tilted.",
      width: 1200,
      height: 1600,
    },
    {
      title: "Canelés, Kaori's favourite in Your Lie in April",
      jp: "カヌレ",
      src: "/images/canele.jpeg",
      alt: "A tray of dark caramelised canelés on a bakery shelf, with a handwritten Classic Canelé label.",
      width: 3120,
      height: 4160,
    },
  ],
};
