export type Project = {
  /** File name in public/logos, without the extension */
  logo: string;
  name: string;
  description: string;
  /** Shown at the end of the row: platform or language, and whether it is open source */
  detail: string;
  url: string;
};

export const apps: Project[] = [
  {
    logo: "patterns",
    name: "Patterns",
    description: "A private OCD app built around ERP.",
    detail: "iPhone, Android, open source",
    url: "https://patternsocd.com",
  },
  {
    logo: "postie",
    name: "Postie",
    description: "An instant camera that turns your photos into postcards.",
    detail: "iPhone",
    url: "https://postiecam.app",
  },
  {
    logo: "cambium",
    name: "Cambium",
    description: "Identifies your plants and helps you treat the sick ones.",
    detail: "iPhone, Android",
    url: "https://www.getcambiumapp.com",
  },
  {
    logo: "kindling",
    name: "Kindling",
    description: "A travel journal of your trip photos, maps and voice memos.",
    detail: "iPhone",
    url: "https://kindling.gentlelooplabs.com",
  },
  {
    logo: "steepr",
    name: "Steepr",
    description: "A tea timer with brewing guides for 52 teas.",
    detail: "iPhone, Apple Watch",
    url: "https://steepr.launchdoor.studio",
  },
  {
    logo: "splashy",
    name: "Splashy",
    description: "A whiteboard for technical diagrams.",
    detail: "Mac, iPad",
    url: "https://trysplashy.app",
  },
  {
    logo: "lofikofi",
    name: "Lofikofi",
    description: "A cozy little island to focus on.",
    detail: "Mac",
    url: "https://www.lofikofi.space",
  },
  {
    logo: "yard",
    name: "Yard",
    description:
      "Screenshots you can mark up, redact, pin and search, all on your Mac.",
    detail: "Mac",
    url: "https://tryyard.app",
  },
  {
    logo: "glowe",
    name: "Glowe",
    description: "Daily affirmations matched to how you feel.",
    detail: "iPhone",
    url: "https://www.getglowe.app",
  },
  {
    logo: "rezumate",
    name: "Rezumate",
    description: "See what your resume is missing before you apply.",
    detail: "iPhone",
    url: "https://www.rezumate.app",
  },
  // {
  //   logo: "rise-and-rattle",
  //   name: "Rise & Rattle",
  //   description: "Snakes and ladders you can play against bots.",
  //   detail: "iPhone",
  //   url: "https://apps.apple.com/us/app/rise-rattle/id6781202438",
  // },
  {
    logo: "orbit",
    name: "Orbit",
    description:
      "A terminal workspace for agents, with shells that outlive the window.",
    detail: "Mac, open source",
    url: "https://orbit.launchdoor.studio",
  },
  {
    logo: "queriously",
    name: "Queriously",
    description: "A PDF reader that answers questions and cites the passage.",
    detail: "Mac, open source",
    url: "https://www.queriously.app",
  },
  {
    logo: "tidy",
    name: "Tidy",
    description: "A calendar that also runs your scripts.",
    detail: "Mac, Windows, Linux, open source",
    url: "https://tidy.launchdoor.studio",
  },
];

export const saas: Project[] = [
  {
    logo: "apimask",
    name: "ApiMask",
    description: "30 ready-made APIs for social data, SEO, email and QR codes.",
    detail: "Web",
    url: "https://www.apimask.dev",
  },
  {
    logo: "cairnly",
    name: "Cairnly",
    description: "A self-hosted CRM for solo founders and small teams.",
    detail: "Web, open source",
    url: "https://www.cairnly.app",
  },
  {
    logo: "openconduit",
    name: "OpenConduit",
    description: "A WhatsApp CRM you host yourself.",
    detail: "Web, open source",
    url: "https://www.openconduit.dev",
  },
  {
    logo: "trelay",
    name: "Trelay",
    description:
      "A self-hosted link shortener with a CLI and private analytics.",
    detail: "Web, open source",
    url: "https://trelay.dev",
  },
];

export const ml: Project[] = [
  {
    logo: "tablint",
    name: "Tablint",
    description: "Finds problems in your dataset before training.",
    detail: "Python, open source",
    url: "https://tablint.cachevector.org",
  },
  {
    logo: "comprexx",
    name: "Comprexx",
    description: "Model compression toolkit for PyTorch with accuracy cost.",
    detail: "Python, open source",
    url: "https://github.com/cachevector/comprexx",
  },
  {
    logo: "fuzzybunny",
    name: "FuzzyBunny",
    description: "A fast fuzzy string matching library for Python.",
    detail: "Python, C++, open source",
    url: "https://cachevector.github.io/fuzzybunny/",
  },
  {
    logo: "image-diff",
    name: "image-diff",
    description: "High-performance CLI for visual regression testing.",
    detail: "Rust, open source",
    url: "https://github.com/cachevector/image-diff",
  },
  {
    logo: "utter",
    name: "Utter",
    description: "Offline text to speech for Apple Silicon.",
    detail: "Mac, open source",
    url: "https://github.com/cachevector/utter",
  },
  {
    logo: "voxflow",
    name: "VoxFlow",
    description: "Offline voice dictation for your Mac.",
    detail: "Mac, open source",
    url: "https://voxflow.cachevector.com",
  },
];

export type PullRequest = {
  project: string;
  description: string;
  repo: string;
  number: number;
  /** Month and year */
  merged: string;
};

/** Merged pull requests to other people's projects */
export const pullRequests: PullRequest[] = [
  {
    project: "Voicebox",
    description: "Fixed voice sample uploads failing on Python 3.13.",
    repo: "jamiepine/voicebox",
    number: 853,
    merged: "Jul 2026",
  },
  {
    project: "llmfit",
    description: "Added a filter for finding models by license.",
    repo: "AlexsJones/llmfit",
    number: 300,
    merged: "Mar 2026",
  },
  {
    project: "llmfit",
    description: "Added estimates of how much disk space each model needs.",
    repo: "AlexsJones/llmfit",
    number: 304,
    merged: "Apr 2026",
  },
  {
    project: "COSMIC",
    description: "Fixed missing mouse pointers in older Linux cursor themes.",
    repo: "pop-os/cosmic-comp",
    number: 2527,
    merged: "Jul 2026",
  },
  {
    project: "Vix",
    description:
      "Made package installs verify that dependencies haven't changed.",
    repo: "vixcpp/cli",
    number: 1,
    merged: "Mar 2026",
  },
  {
    project: "Tachyon",
    description:
      "Added prefix caching, so repeated prompts skip work already done.",
    repo: "JINO-ROHIT/tachyon",
    number: 13,
    merged: "Mar 2026",
  },
];
