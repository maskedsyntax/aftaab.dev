export type Project = {
  /** File name in public/logos, without the extension */
  logo: string;
  name: string;
  description: string;
  /** Shown at the end of the row: platforms for apps, language for source */
  detail: string;
  url: string;
};

export const apps: Project[] = [
  {
    logo: "patterns",
    name: "Patterns",
    description: "A private OCD journal with tools for ERP practice.",
    detail: "iPhone, iPad, Mac, Android",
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
    description: "Identifies a plant from a photo and helps you treat a sick one.",
    detail: "iPhone, Android",
    url: "https://www.getcambiumapp.com",
  },
  {
    logo: "kindling",
    name: "Kindling",
    description: "Builds a travel journal and map from your trip photos.",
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
    description: "A whiteboard for sketches and technical diagrams.",
    detail: "Mac, iPad",
    url: "https://trysplashy.app",
  },
  {
    logo: "lofikofi",
    name: "Lofikofi",
    description: "A focus timer with ambient sound, a board and daily to-dos.",
    detail: "Mac",
    url: "https://www.lofikofi.space",
  },
  {
    logo: "yard",
    name: "Yard",
    description: "A fast screenshot tool with arrows, text and quick copy.",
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
    description: "Checks your resume against a job post and shows what to fix.",
    detail: "iPhone",
    url: "https://www.rezumate.app",
  },
  {
    logo: "rise-and-rattle",
    name: "Rise & Rattle",
    description: "Snakes and ladders, with bots when nobody else is around.",
    detail: "iPhone",
    url: "https://apps.apple.com/us/app/rise-rattle/id6781202438",
  },
  {
    logo: "apimask",
    name: "ApiMask",
    description: "Web APIs for validation, SEO checks, QR codes and more.",
    detail: "Web",
    url: "https://www.apimask.dev",
  },
];

export const openSource: Project[] = [
  {
    logo: "orbit",
    name: "Orbit",
    description: "A Mac terminal that keeps your shells running after you close it.",
    detail: "Swift",
    url: "https://github.com/launchdoor-studio/orbit",
  },
  {
    logo: "tablint",
    name: "Tablint",
    description: "Finds problems in a dataset before you train a model on it.",
    detail: "Python",
    url: "https://github.com/cachevector/tablint",
  },
  {
    logo: "cairnly",
    name: "Cairnly",
    description: "A self-hosted CRM for founders and small teams.",
    detail: "TypeScript",
    url: "https://github.com/launchdoor-studio/cairnly",
  },
  {
    logo: "openconduit",
    name: "OpenConduit",
    description: "A WhatsApp CRM you can run on your own server.",
    detail: "TypeScript",
    url: "https://github.com/launchdoor-studio/openconduit",
  },
  {
    logo: "queriously",
    name: "Queriously",
    description: "A PDF reader for Mac that answers questions and cites the page.",
    detail: "TypeScript, Rust",
    url: "https://github.com/launchdoor-studio/queriously",
  },
  {
    logo: "voxflow",
    name: "VoxFlow",
    description: "Offline dictation for Mac. Hold a shortcut, speak, get text.",
    detail: "Rust",
    url: "https://github.com/cachevector/voxflow",
  },
  {
    logo: "tidy",
    name: "Tidy",
    description: "A calendar that runs your scripts alongside your tasks.",
    detail: "Rust",
    url: "https://github.com/launchdoor-studio/tidy",
  },
  {
    logo: "comprexx",
    name: "Comprexx",
    description: "Shrinks PyTorch models and checks their accuracy afterwards.",
    detail: "Python",
    url: "https://github.com/cachevector/comprexx",
  },
];
