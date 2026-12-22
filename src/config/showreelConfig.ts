import { AVATAR_ASSET } from "../generated/avatar";

export const showreelConfig = {
  englishName: {
    full: "Hossam Abdelmoneim Abdelazim",
    short: "Hossam",
  },
  arabicName: {
    full: "حسام عبد المنعم عبد العظيم",
    short: "حسام",
  },
  role: "Founder & Software Architect",
  companyFocus: "A software house for ambitious teams",
  callToAction: "DM NOW",
  durationInSeconds: 30,
  fps: 30,
  width: 1080,
  height: 1920,
  avatar: AVATAR_ASSET,
  hook: "Custom apps. Smarter systems. Telegram bots. AI automation.",
  badges: [
    "Software House",
    "Custom Apps",
    "Restaurants & Enterprise",
    "Web & Telegram Bots",
    "AI Automation",
    "24/7 Smart Systems",
    "3+ Years Experience",
    "Built to Scale",
  ],
  showcases: [
    {
      number: "01",
      title: "Restaurants\n& Enterprise",
      accent: "OPERATIONS, REIMAGINED",
      features: [
        "Smart ordering & kitchen ops",
        "Table and service workflows",
        "Enterprise dashboards",
        "High-converting web pages",
      ],
      icon: "◈",
    },
    {
      number: "02",
      title: "Custom Apps\n& Web",
      accent: "BUILT AROUND YOUR VISION",
      features: [
        "Bespoke mobile apps",
        "Modern web applications",
        "Scalable product APIs",
        "Responsive interfaces",
      ],
      icon: "⌘",
    },
    {
      number: "03",
      title: "Telegram Bots\n& AI",
      accent: "AUTOMATION THAT WORKS",
      features: [
        "Automated Telegram workflows",
        "Instant customer & order bots",
        "Practical AI agents",
        "End-to-end automation",
      ],
      icon: "✳",
    },
  ],
  capabilityTree: [
    "Mobile & Web Apps",
    "Restaurant & Enterprise Systems",
    "Telegram Bots",
    "AI Automation",
  ],
} as const;
