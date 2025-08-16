
import { img } from 'framer-motion/client';
import img1 from '../pages/caseStudy/maideaze.svg';
import img2 from '../pages/caseStudy/solidwealth.svg';
import img3 from '../pages/caseStudy/wildflower.svg';
import img4 from './design1.svg';
import img5 from './design2.svg';
import img6 from './design3.svg';
import img7 from './design4.svg';
import img8 from './design5.svg';
// This file contains the data for case studies
// Each case study has an id, image, title, description, client, turnaround, country, techStack, industry, and scopeOfWork

export const caseStudiesData = [
  {
    id: "wildflower-labs",
    image: img3,
    title: "Wildflower Labs",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    client: "Wildflower Labs",
    turnaround: "under development",
    country: { name: "Dubai (UAE)", flag: "🇦🇪" },
    techStack: ["Next.js", "CSS", "Framer Motion"],
    industry: ["Climate Tech", "ESG"],
    scopeOfWork: ["MVP Development", "UI/UX", "Prototyping"],
    designImage: [img4, img5, img6, img7, img8],
  },
  {
    id: "maideaze",
    image: img1,
    title: "Maideaze",
    description:
      "This is a placeholder description for Maideaze project...",
    client: "Maideaze",
    turnaround: "8 weeks",
    country: { name: "India", flag: "🇮🇳" },
    techStack: ["React", "TailwindCSS", "Firebase"],
    industry: ["Climate Tech", "ESG"],
    scopeOfWork: ["MVP Development", "UI/UX", "Prototyping"],
  },
  {
    id: "solid-wealth",
    image: img2,
    title: "Solid Wealth",
    description:
      "This is a placeholder description for Solid Wealth project...",
    client: "Solid Wealth",
    turnaround: "10 weeks",
    country: { name: "USA", flag: "🇺🇸" },
    techStack: ["Vue.js", "CSS", "Firebase"],
    industry: ["Climate Tech", "ESG"],
    scopeOfWork: ["MVP Development", "UI/UX", "Prototyping"],
  },
];
