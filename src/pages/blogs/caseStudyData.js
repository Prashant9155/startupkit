const caseStudyData = [
  {
    id: 1,
    image: require("../../assets/elem.png"),
    case: "Elympiad",
    title: "Elympiad Case Study",
    buttonText: "read more",
    founder: "John Doe",
    quote:
      "“The client is a passionate entrepreneur with a vision to create a competitive quiz platform that engages participants, brands, and educational institutions. They identified a gap in the market for quizzes that go beyond entertainment, focusing on skill development and brand engagement.”",
    vision:
      "To make quizzes not just a fun pastime but an impactful tool for learning and branding",
    description:
      "Elympiad, a leading company in the [industry] sector, has significantly contributed to [specific impact or innovation]. Their groundbreaking work in [field/technology] has set new standards and led to numerous industry advancements.",

    sections: {
      needs: {
        image: require("../../assets/elemNeed.png"),
        title: "Needs",
        content: [
          "Elympiad aimed to host dynamic quizzes tailored for diverse audiences—students, corporate teams, and casual learners—while allowing brands to sponsor quizzes to boost their visibility and engagement.",
        ],
        list: [
          "Engages users through an intuitive, gamified interface.",
          "Provides brands with a medium to host quizzes, enhancing their outreach.",
          "Ensures scalability to accommodate thousands of participants in real time.",
        ],
      },
      challenges: {
        image: require("../../assets/siteMap.png"),
        title: "Challenge",
        content: [
          "Before approaching Indic Lancers, the client faced several challenges:",
        ],
        list: [
          "Lack of Technical Expertise: The client had a solid idea but lacked the technical know-how to bring it to life.",
          "Time Sensitivity: Elympiad had to be ready within a tight timeline to align with upcoming brand partnerships.",
          "Complex Requirements:",
          "Multiple quiz formats, from rapid-fire rounds to leaderboard-based competitions.",
          "Real-time scoring and AI-driven analytics.",
          "Sponsor features like branded quiz templates and detailed participation metrics.",
        ],
      },
      solution: {
        image: require("../../assets/dashboardImage.png"),
        title: "Solution",
        content: [
          "Indic Lancers leveraged the Indic StartUp Kit to transform the client’s vision into a scalable and engaging platform. Key steps included:",
          "Key features implemented include:",
        ],
        sections: [
          {
            title: "1. Discovery and Planning",
            content: [
              "Client Workshop: Held brainstorming sessions to understand the client’s vision, user personas, and technical requirements.",
              "Roadmap Creation: Developed a detailed project roadmap with milestones for design, development, and testing phases.",
            ],
          },
          {
            title: "2. MVP Development (Completed in 90 Days)",
            content: [
              "The MVP focused on the following features:",
              {
                title: "User App",
                content: [
                  "A sleek and gamified interface for participants, allowing easy registration, quiz participation, and leaderboard tracking.",
                ],
              },
              {
                title: "Sponsor Dashboard",
                content: [
                  "Tools for brands to:",
                  "- Create and host quizzes.",
                  "- Access real-time analytics like user demographics and engagement levels.",
                  "- Customize quiz themes to reflect their branding.",
                ],
              },
              {
                title: "Admin Panel",
                content: [
                  "Comprehensive management for quiz creation, moderation, and reporting.",
                ],
              },
            ],
          },
        ],
      },

      results: {
        title: "Results & Impacts",
        content: [
          "Elympiad achieved remarkable outcomes within months of launch:",
        ],
        list: [
          "Increased user engagement by 75%.",
          "Secured partnerships with 50+ brands.",
          "Supported over 10,000 concurrent users during peak hours.",
        ],
      },
    },
  },
];

export default caseStudyData;
