export type ExperienceItem = {
  title: string;
  organisation?: string;
  period?: string;
  summary: string;
  tools?: string[];
  link?: { label: string; href: string };
  /** A video shown as a clickable thumbnail that opens on YouTube. */
  video?: { title: string; href: string; thumbnail: string };
  image?: { src: string; alt: string; width: number; height: number };
};

/** Internships first, then mentoring and teaching. */
export const internships: ExperienceItem[] = [
  {
    title: "Application Developer (internship)",
    organisation: "PT Bank Central Asia Tbk",
    period: "February 2026 to February 2027",
    summary:
      "I build features for managing budgets and the stock of PCs, laptops, accessories and software licences.",
    tools: ["OutSystems", "SQL", "REST API", "Excel"],
    video: {
      title: "Watch my internship video",
      href: "https://www.youtube.com/watch?v=ZO_ZWPLZLSo",
      thumbnail: "https://i.ytimg.com/vi/ZO_ZWPLZLSo/maxresdefault.jpg",
    },
    image: {
      src: "/images/internship-team.jpeg",
      alt: "About seventeen colleagues posing together with hand signs in an open-plan office, one holding a cake.",
      width: 1200,
      height: 1600,
    },
  },
];

export const mentoring: ExperienceItem[] = [
  {
    title: "BSLC Mentor",
    organisation: "BINUS University",
    period: "September 2024 to January 2025",
    summary: "I ran weekly study sessions for first-year students.",
  },
  {
    title: "Freshmen Chaperone",
    organisation: "BINUS University",
    period: "2024",
    summary:
      "I guided first-year students through orientation and their first-year programme.",
    image: {
      src: "/images/freshmen-chaperone.jpeg",
      alt: "A classroom of first-year students in white shirts holding up four fingers, with chaperones in teal shirts at the back in front of an orange wall.",
      width: 4032,
      height: 3024,
    },
  },
];

export type Research = {
  title: string;
  authors: string;
  status: string;
  links: { label: string; href: string }[];
  projectSlug?: string;
};

export const research: Research[] = [
  {
    title:
      "Comparative Analysis of AI Models for Detecting Online Gambling Promotion from Trending YouTube Shorts' Comments in Indonesia",
    authors: "A. J. Saliano, B. Santosa, R. Safira, D. Diana, S. Priccilia",
    status: "Accepted at ICoABCD 2025",
    links: [
      {
        label: "Paper (PDF)",
        href: "https://drive.google.com/file/d/1H_XPnSZX3A-_JagU2ezWfjuImbd9onXa/view",
      },
    ],
    projectSlug: "gambling-promotion-detector",
  },
];

/** Set to true to show the ongoing summarization research. */
export const showOngoingResearch = false;
export const ongoingResearch =
  "Comparing Mamba-based and Transformer editors for long-document extractive summarization. Experiments in progress.";
