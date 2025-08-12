// data/caseStudiesData.js
import imgLogoWildflower from '../pages/caseStudy/wildflower.svg'
import imgLogoMaidEaze from '../pages/caseStudy/maideaze.svg';
import imgLogoSolidWealth from '../pages/caseStudy/solidwealth.svg';

import design1 from './design1.svg';
import design2 from './design2.svg';
import design3 from './design3.svg';
import design4 from './design4.svg';
import design5 from './design5.svg';

// (Optional) Reuse logos for “flows”/slides if you don’t have separate PNGs/SVGs yet
const slideA = imgLogoMaidEaze;
const slideB = imgLogoSolidWealth;
const slideC = imgLogoWildflower;

// Each case study can drive the entire detail page from here.
export const caseStudiesData = [
  {
    id: "wildflower-labs",
    image: imgLogoWildflower, // card logo
    title: "Wildflower Labs",
    description:
      "A climate-tech MVP focused on Scope 3 emissions reporting and supplier data workflows. We delivered a fast, modular foundation with clean UI and frictionless onboarding.",
    client: "Wildflower Labs",
    turnaround: "Under Development",
    country: { name: "Dubai (UAE)", flag: "🇦🇪" },

    // Chips
    techStack: ["Next.js", "Tailwind", "Framer Motion", "Chakra UI"],
    industry: ["Climate Tech", "ESG", "B2B SaaS"],
    scopeOfWork: [
      "MVP Development",
      "UI/UX",
      "Prototyping",
      "Dashboard",
      "Onboarding Flow",
    ],

    // 3-column “showcase” gallery (up to 5 images; last one is tall)
    designShowcase: [design1, design2, design3, design4, design5],

    // Dynamic slider sections — this replaces LoginFlowSlider, Dashboard1, Dashboard2, etc.
    sections: [
      {
        title: "Login / Onboarding Flow",
        images: [slideA, slideB, slideC],
      },
      {
        title: "Operations Dashboard",
        images: [slideB, slideC, slideA],
      },
      {
        title: "Reports & Insights",
        images: [slideC, slideA, slideB],
      },
    ],
  },

  // Example second case study (optional — shows how it scales)
  {
    id: "maid-eaze",
    image: imgLogoMaidEaze,
    title: "MaidEaze",
    description:
      "Home-services booking platform MVP with streamlined funnel and wallet-based payments.",
    client: "MaidEaze",
    turnaround: "45 Days",
    country: { name: "India", flag: "🇮🇳" },
    techStack: ["Next.js", "Firebase", "Tailwind"],
    industry: ["Marketplace", "Consumer Tech"],
    scopeOfWork: ["MVP Development", "UI/UX", "Admin Panel"],
    designShowcase: [design1, design2, design3, design4, design5],
    sections: [
      { title: "Login / Onboarding Flow", images: [slideA, slideB, slideC] },
      { title: "Booking Dashboard", images: [slideB, slideC, slideA] },
    ],
  },
];
