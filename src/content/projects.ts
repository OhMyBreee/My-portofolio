export type ProjectLink = { label: string; href: string };

/**
 * How a featured project is pictured.
 * - "image": a picture from public/
 * - "pipeline": a step diagram drawn in HTML, for projects without a good picture.
 *   The case study page lets visitors open each step to read its `detail`.
 */
export type ProjectVisual =
  | { kind: "image"; src: string; alt: string; width: number; height: number; light?: boolean }
  | { kind: "pipeline"; steps: PipelineStep[]; label: string };

export type PipelineStep = { label: string; detail: string };

export type FeaturedProject = {
  slug: string;
  title: string;
  summary: string;
  proof?: string;
  /** A verified headline number, animated as a counter. */
  stat?: { value: number; suffix?: string; label: string };
  tools: string[];
  visual: ProjectVisual;
  /** Case study sections. Leave a field out if there is no verified content. */
  problem?: string;
  role?: string[];
  approach?: string[];
  result?: string;
  limitations?: string;
  credits?: { text: string; href?: string }[];
  links: ProjectLink[];
};

export type MoreProject = {
  title: string;
  summary: string;
  tools: string[];
  link?: ProjectLink;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "gambling-promotion-detector",
    title: "Online gambling promotion detector",
    summary:
      "We compared four models for spotting disguised online gambling promotions in Indonesian YouTube Shorts comments.",
    proof: "IndoBERT reached a 94% F1-score. The paper was accepted at ICoABCD 2025.",
    stat: { value: 94, suffix: "%", label: "F1-score with IndoBERT" },
    tools: ["Mistral-7B", "IndoBERT", "RoBERTa", "Naive Bayes", "Random Forest", "YouTube Data API"],
    visual: {
      kind: "pipeline",
      label: "Pipeline: collect comments, normalise text, label with Mistral-7B and human checks, compare four models.",
      steps: [
        {
          label: "Collect comments",
          detail:
            "We collected comments from 56 unique trending Shorts over seven days, from 28 February to 6 March 2025, with the YouTube Data API.",
        },
        {
          label: "Normalise text",
          detail: "We normalised the text to undo the symbol and character tricks promoters use.",
        },
        {
          label: "Label: Mistral-7B + human check",
          detail: "Mistral-7B produced first-pass labels, which we then checked by hand.",
        },
        {
          label: "Compare 4 models",
          detail: "We compared Bernoulli Naive Bayes, Random Forest, IndoBERT and RoBERTa.",
        },
      ],
    },
    problem:
      "Gambling promoters disguise their text with symbols and unusual characters so that it slips past moderation.",
    role: [
      "Led the methodology design.",
      "Prepared the dataset.",
      "Implemented the first-pass labelling with Mistral-7B.",
      "Worked on model training.",
      "Contributed to the literature review and methodology.",
    ],
    result:
      "IndoBERT performed best, with a 94% F1-score. The paper was accepted at ICoABCD 2025.",
    limitations: "The data covers only YouTube Shorts comments, from a single week.",
    links: [
      { label: "Code", href: "https://github.com/OhMyBreee/OnlineGamblingPromotionDetector" },
      {
        label: "Dataset",
        href: "https://www.kaggle.com/datasets/bukanbryan/online-gambling-promotions-in-trending-shorts",
      },
      {
        label: "Paper (PDF)",
        href: "https://drive.google.com/file/d/1H_XPnSZX3A-_JagU2ezWfjuImbd9onXa/view",
      },
    ],
  },
  {
    slug: "licence-plate-recognition",
    title: "Indonesian licence plate recognition",
    summary:
      "We built a system that finds an Indonesian licence plate in an image, then reads its characters.",
    proof: "Two YOLO models served through FastAPI, with a Next.js dashboard and an ESP32-CAM version.",
    tools: ["YOLO", "FastAPI", "Next.js", "ESP32-CAM"],
    visual: {
      kind: "pipeline",
      label: "Pipeline: image, YOLO plate detection, YOLO character detection, FastAPI, Next.js dashboard.",
      steps: [
        { label: "Image", detail: "The system starts from an image with an Indonesian licence plate in it." },
        { label: "YOLO: find plate", detail: "The first YOLO model detects where the plate is." },
        { label: "YOLO: read characters", detail: "A second YOLO model detects the characters on the plate." },
        { label: "FastAPI", detail: "FastAPI serves both models." },
        { label: "Dashboard", detail: "A Next.js dashboard runs inference." },
      ],
    },
    role: [
      "Lead developer and project manager.",
      "Trained the detection models.",
      "Built the frontend and backend, with help from a teammate on some features.",
      "Integrated the embedded system.",
    ],
    approach: [
      "A separate embedded version runs on an ESP32-CAM.",
    ],
    credits: [
      { text: "GitHub user n-Alan777 contributed to the FastAPI inference and database work.", href: "https://github.com/n-Alan777" },
      {
        text: "Dataset: Indonesian License Plate Dataset by Juan Thomas Wijaya.",
        href: "https://www.kaggle.com/datasets/juanthomaswijaya/indonesian-license-plate-dataset",
      },
    ],
    links: [
      { label: "Model and API code", href: "https://github.com/OhMyBreee/Plate-Recognition" },
      { label: "Dashboard code", href: "https://github.com/OhMyBreee/LPR-Recogniton-Frontend" },
    ],
  },
  {
    slug: "jernih",
    title: "Jernih, water pollution reporting",
    summary:
      "A web app where people report water pollution and see reported cases on an interactive map.",
    proof: "My part: the original Figma MVP, the conservation feature, the predictive model and the prediction page.",
    tools: ["React", "TypeScript", "Supabase", "shadcn/ui", "Machine learning"],
    visual: {
      kind: "image",
      src: "/jernihLogo.svg",
      alt: "Jernih logo",
      width: 240,
      height: 240,
      light: true,
    },
    role: [
      "Designed the original Figma MVP.",
      "Built the conservation feature.",
      "Built the predictive model and the prediction page.",
    ],
    links: [{ label: "Live demo", href: "https://jernih.vercel.app" }],
  },
];

export const moreProjects: MoreProject[] = [
  {
    title: "Guitar Chord Recognizer",
    summary:
      "A team project: a CNN and LSTM model that identifies guitar chords from audio, with a Next.js frontend and Flask backend. It reached over 94% test accuracy. I was lead developer, trained the model, did research and integrated the model into the backend.",
    tools: ["Python", "TensorFlow"],
    link: { label: "Code", href: "https://github.com/Zaps36/guitar_chord_recognition" },
  },
  {
    title: "Motorcycle theft alert",
    summary:
      "A team concept that raises an alert when YOLOv5 detects a person entering a marked area.",
    tools: ["Python", "PyTorch"],
  },
  {
    title: "BitHub",
    summary: "A group prototype of a learning platform for algorithms and data structures.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: {
      label: "Prototype",
      href: "https://ohmybreee.github.io/BitHub/HCI_RevisiHome_Jeisen/index.html",
    },
  },
  {
    title: "DiamondCut Motors",
    summary: "A frontend for a fictional car company, and one of my early web projects.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: { label: "Site", href: "https://ohmybreee.github.io/DiamondCutMotors/Home%20Page/" },
  },
];
