# Content facts and rules

Read this before changing any copy, link, picture or project on the site. The live copy is in `src/content/`. This file records what is verified and what must not be claimed. Bryan will be asked about the page in interviews, so accuracy matters more than polish.

## Rules

- Never invent facts: metrics, employers, dates, users, awards, testimonials or Bryan's role in a team project. Use only this file, Bryan's own input and what is already in the repository.
- No verified content means no item on the page. No "TBD", "Coming soon", lorem ipsum or empty sections.
- No stock photos, generated images or grey placeholder boxes. Use a layout that works without a picture (`kind: "pipeline"`).
- Look at each picture before using it and write alt text for what it shows. Leave out pictures with personal data (plate numbers, phone numbers, private email).
- Credit teamwork: "we" for team results, and Bryan's part only where it is known.
- English, first person, short plain sentences. No "passionate about", "bridges creativity and AI" or similar filler.
- Spell it "portfolio" in visible text. Leave URLs and the repository name (`portofolio`) as they are.

## Profile

- Computer Science student at BINUS University since 2023, specialising in intelligent systems. Expected graduation June 2027.
- GPA: the site says 3.87. An earlier brief, citing the CV, said 3.86. Check with Bryan before changing it.
- Target roles: machine learning engineer, software engineer. Based in Jakarta and Tangerang Selatan.
- Education: BINUS University, 2023 to present. SMAK 5 PENABUR Jakarta, 2020 to 2023.
- Skills: the list in `src/content/site.ts`. Do not add Web 3; no project supports it.

## Links

- Email: bryan98market@gmail.com
- GitHub: https://github.com/OhMyBreee
- LinkedIn: https://www.linkedin.com/in/bryansantosa/
- LeetCode: https://leetcode.com/u/BukanBryan/
- Instagram: https://instagram.com/breee.avi
- Design portfolio: https://bukanbryan.my.canva.site/
- CV: `public/CV Bryan Santosa_NEW.pdf`. Bryan says it is not up to date.

## Experience

- **PT Bank Central Asia Tbk**, Application Developer (internship), 2 Feb 2026 to 1 Feb 2027. Built features to manage budget, PC/laptop, accessories and licence stock. OutSystems, Excel, SQL, REST API. No result number given. Video: https://www.youtube.com/watch?v=ZO_ZWPLZLSo
- **BSLC Mentor**, September 2024 to January 2025: weekly study sessions for first-year students.
- **Freshmen Chaperone**, 2024: guided first-year students through orientation and their first-year programme.
- Do not list junior high school roles.
- Ongoing summarization research stays hidden (`showOngoingResearch = false`) until Bryan says otherwise. Never state results for it.

## Featured projects

### Online gambling promotion detector (`gambling-promotion-detector`)

- Paper: "Comparative Analysis of AI Models for Detecting Online Gambling Promotion from Trending YouTube Shorts' Comments in Indonesia". Authors in order: A. J. Saliano, B. Santosa, R. Safira, D. Diana, S. Priccilia.
- Status: **accepted** at ICoABCD 2025. Do not write "published" or add a DOI.
- Data: comments from 56 unique trending Shorts, 28 February to 6 March 2025, YouTube Data API. Older copy saying "top 50" or "May 2025" is wrong.
- Approach: text normalisation, Mistral-7B first-pass labels checked by people, then Bernoulli Naive Bayes, Random Forest, IndoBERT and RoBERTa.
- Result: IndoBERT was best, 94% F1-score. Limitation: only Shorts comments, from a single week.
- Bryan: led the methodology design, prepared the dataset, implemented the Mistral labelling, worked on model training, contributed to the literature review and methodology.
- Links: [code](https://github.com/OhMyBreee/OnlineGamblingPromotionDetector), [dataset](https://www.kaggle.com/datasets/bukanbryan/online-gambling-promotions-in-trending-shorts), [paper](https://drive.google.com/file/d/1H_XPnSZX3A-_JagU2ezWfjuImbd9onXa/view).
- `judol.jpeg` is decorative; keep the pipeline diagram.

### Indonesian licence plate recognition (`licence-plate-recognition`)

- One YOLO model finds the plate, a second reads the characters. FastAPI serves them, a Next.js dashboard runs inference, and a separate embedded version uses an ESP32-CAM.
- No verified metric, so state none.
- Bryan: lead developer, project manager, AI trainer, frontend, backend (with a teammate's help on some features), embedded integration.
- Required credits: GitHub user n-Alan777 (FastAPI inference and database work), and the [Indonesian License Plate Dataset](https://www.kaggle.com/datasets/juanthomaswijaya/indonesian-license-plate-dataset) by Juan Thomas Wijaya.
- Links: [model and API](https://github.com/OhMyBreee/Plate-Recognition), [dashboard](https://github.com/OhMyBreee/LPR-Recogniton-Frontend). **Do not link to the `license-plate-embedded` repository.**

### Jernih (`jernih`)

- People report water pollution and see cases on an interactive map. React, TypeScript, Supabase, shadcn/ui, machine learning. Demo: https://jernih.vercel.app
- Bryan: original Figma MVP, conservation feature, predictive model, prediction page.
- Do not repeat the user numbers, partner counts or testimonials on the Jernih site; they are not verified.

## More projects

- **Guitar Chord Recognizer:** team project. CNN and LSTM, Next.js frontend, Flask backend, over 94% test accuracy. Bryan: lead developer, model backend integration, model training and research. https://github.com/Zaps36/guitar_chord_recognition
- **Motorcycle theft alert:** team concept using YOLOv5. Show without a link (the old one opened a raw Drive folder).
- **BitHub:** group prototype. https://ohmybreee.github.io/BitHub/HCI_RevisiHome_Jeisen/index.html
- **DiamondCut Motors:** early project for a fictional car company. https://ohmybreee.github.io/DiamondCutMotors/Home%20Page/
