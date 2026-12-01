import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";

export const HERO_CONTENT = `I build data pipelines that turn messy, unstructured public information into datasets people can actually decide from. My work sits where browser automation, OCR and language models meet — collecting at scale, then extracting structure from it without letting a model invent anything that wasn't in the source. I most recently did this for automobile market intelligence during my internship at Tata Motors.`;

export const ABOUT_TEXT = `I'm a data and ML engineer with a focus on applied market intelligence. During my internship at Tata Motors I built an end-to-end newspaper intelligence system: automated collection of daily newspaper PDFs across Telugu, Odia and Hindi editions, OCR and keyword scoring to find the pages that mattered, machine translation to bring everything into one language, and a vision model to pull structured advertisement data out of the images.

The part of that work I care most about is grounding. It's easy to get a language model to fill in a field; it's much harder to make sure every value it returns can be traced to a specific substring in the source. I've spent a lot of time on prompt designs, regex fallbacks and validation layers that make extraction trustworthy rather than merely fluent.

Outside of pipelines I work in Python, SQL and R, build front-ends in React and Next.js, and I'm steadily moving deeper into machine learning — currently working through model evaluation and retrieval systems.`;

export const EXPERIENCES = [
  {
    year: "Summer 2026",
    role: "Data Science Intern",
    company: "Tata Motors Limited",
    description: `Built an AI-driven newspaper intelligence system for automobile market analysis. Automated the daily collection of multilingual newspaper PDFs, detected advertisement pages using an OCR and keyword-scoring pass, translated non-English content, and extracted structured advertisement data — OEM, model, dealer, offers, exchange bonus and geography — using a vision language model with strict grounding constraints. Replaced a manual read-and-record workflow.`,
    technologies: ["Python", "Playwright", "EasyOCR", "Transformers", "Gemini Vision"],
  },
  {
    year: "2026",
    role: "Competitive Intelligence Pipelines",
    company: "Client work",
    description: `Designed and shipped two production scrapers. The first collected automotive ad-library data across three vehicle models and thirty Indian cities, with regex-grounded field extraction, multi-key LLM failover and SQLite deduplication. The second mined public ownership reviews with full checkpoint-and-resume support, cookie session management and a genuine-review classifier, feeding a pain-point analysis over 1,415 reviews across four competing models.`,
    technologies: ["Python", "Selenium", "Playwright", "pandas", "SQLite"],
  },
];

export const PROJECTS = [
  {
    title: "Newspaper Intelligence System",
    image: project1,
    description:
      "End-to-end pipeline that collects multilingual newspaper PDFs, detects automobile advertisements via OCR and keyword scoring, translates them, and extracts structured market data using a vision model. Built during my Tata Motors internship; source code is private.",
    technologies: ["Python", "EasyOCR", "Transformers", "Gemini Vision"],
  },
  {
    title: "Ad Library Scraper",
    image: project2,
    description:
      "Async scraper covering three vehicle models across thirty cities. Regex-grounded extraction with an LLM refinement layer that is explicitly forbidden from inferring anything not present in the source text, plus multi-key failover and SQLite dedup.",
    technologies: ["Python", "Playwright", "Gemini API", "SQLite"],
  },
  {
    title: "Review Mining & Pain-Point Analysis",
    image: project3,
    description:
      "Resumable review scraper with checkpointing and session management, paired with a thematic analysis over 1,415 reviews across four competing models. Surfaced engine performance and after-sales service as the dominant complaint categories.",
    technologies: ["Python", "Selenium", "pandas", "TextBlob"],
  },
];

export const CONTACT = {
  location: "Pune, Maharashtra, India",
  email: "+91 8600846474 | bhavsaraaryan80@gmail.com",
};

export const SOCIALS = {
  linkedin: "https://linkedin.com/in/aryan-bhavsar-352500189",
  github: "https://github.com/TAaryanb/TAaryanb",
};
