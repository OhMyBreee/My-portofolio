export type Education = {
  school: string;
  detail?: string;
  period: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export const site = {
  name: "Bryan Santosa",
  role: "Machine Learning and Software Engineer",
  url: "https://my-portofolio-kcp8.vercel.app",
  headline:
    "I build machine learning systems and the interfaces people use them through.",
  intro:
    "Computer Science student at BINUS University working on language and computer vision projects, with a background in design.",
  location: "Jakarta and Tangerang Selatan, Indonesia",
  graduation: "June 2027",
  photo: {
    src: "/images/profile-cutout.png",
    alt: "Bryan laughing with one hand over his eyes, wearing a cream and orange varsity jacket over a black T-shirt.",
  },
  cv: "/CV Bryan Santosa_NEW.pdf",
  links: {
    email: "bryan98market@gmail.com",
    github: "https://github.com/OhMyBreee",
    linkedin: "https://www.linkedin.com/in/bryansantosa/",
    leetcode: "https://leetcode.com/u/BukanBryan/",
    instagram: "https://instagram.com/breee.avi",
    design: "https://bukanbryan.my.canva.site/",
  },
  about: [
    "I study Computer Science at BINUS University, specialising in intelligent systems, with a GPA of 3.86 out of 4.00. I expect to graduate in June 2027.",
    "I also have a long background in design: visual communication, branding and UI/UX prototyping.",
  ],
  education: [
    {
      school: "BINUS University",
      detail: "Computer Science, intelligent systems. Expected graduation June 2027.",
      period: "2023 to present",
    },
    { school: "SMAK 5 PENABUR Jakarta", period: "2020 to 2023" },
  ] satisfies Education[],
  outsidePhotos: [
    {
      src: "/images/badminton.jpeg",
      alt: "About seventeen friends posing together on a green indoor badminton court, some holding rackets.",
      caption: "Badminton nights",
      width: 4080,
      height: 2296,
    },
    {
      src: "/images/cat.jpeg",
      alt: "A young ginger cat sitting against a textured wall in the sun, head tilted.",
      caption: "Negotiations ongoing",
      width: 1200,
      height: 1600,
    },
    {
      src: "/images/canele.jpeg",
      alt: "A tray of dark caramelised canelés on a bakery shelf, with a handwritten Classic Canelé label.",
      caption: "Canelés, Kaori's favourite in Your Lie in April",
      width: 3120,
      height: 4160,
    },
  ],
  outsideWork:
    "Outside work: badminton, chasing better headphones, collecting memes and negotiating with cats.",
  skills: [
    { name: "Machine learning", items: ["Python", "PyTorch", "TensorFlow"] },
    {
      name: "Web",
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Flask",
        "Laravel",
        "PHP",
        "OutSystems"
      ],
    },
    { name: "Data", items: ["MySQL", "Supabase"] },
    { name: "Other languages", items: ["C", "C++", "Java"] },
    {
      name: "Design and hardware",
      items: ["Figma", "Photoshop", "Premiere Pro", "Arduino"],
    },
  ] satisfies SkillGroup[],
};

export const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];
