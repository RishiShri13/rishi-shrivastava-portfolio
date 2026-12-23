// ---------------------------------------------------------------------------
// EDIT ME: this file is the single source of truth for all personal info
// shown across the portfolio. Update the values below and the whole site
// updates automatically — no need to touch any component code.
// ---------------------------------------------------------------------------

export const portfolio = {
  name: {
    first: "Rishi",
    last: "Shrivastava",
    full: "Rishi Shrivastava",
  },
  
  heroTag: "AI Engineer • LLM Developer • Automation Builder",
  role: "AI ENGINEER • LLM DEVELOPER • AUTOMATION BUILDER",
  tagline: "Software Engineer · AI/ML & LLM Applications · Python Backend Developer",

  heroDescription:
    "I build intelligent AI applications that solve real-world problems using Large Language Models, Agentic AI, Retrieval-Augmented Generation (RAG), and scalable backend engineering. Currently pursuing B.Tech in Computer Science, I'm focused on creating production-ready AI systems, autonomous agents, and modern software that transforms ideas into impactful products.",

  about: {
    heading: "Turning data into systems that think, decide, and automate.",
    paragraphs: [
      "I'm a Computer Science undergraduate at Global Institute of Technology, Jaipur, passionate about building AI systems that solve real problems. My work spans LLM applications, Agentic AI, workflow automation, backend engineering, and modern web development. I enjoy transforming ideas into production-ready software by combining intelligent agents, scalable APIs, and clean engineering practices.",
      "Beyond academics, I actively participate in hackathons, solve DSA problems, and continuously explore emerging AI technologies. My goal is to become an AI Engineer who builds products that people genuinely use.",
    ],
    stats: [
      { value: "8.6", label: "CGPA / 10.0" },
      { value: "100+", label: "DSA Problems Solved" },
      { value: "5+", label: "Hackathons Entered" },
    ],
  },

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      school: "Global Institute of Technology, Jaipur, Rajasthan",
      period: "Aug 2024 – Jun 2028",
      detail: "CGPA: 8.6 / 10.0",
    },
    {
      degree: "Senior Secondary (Class XII) & Secondary (Class X)",
      school: "Kanha Makhan Public School, Mathura, Uttar Pradesh",
      period: "April 2020 – March 2023",
      detail: "Percentage: 90%",
    },
  ],

  experience: [
    {
      title: "Artificial Intelligence Upskilling Program",
      org: "My Job Grow · Remote",
      period: "May 2025 – July 2025 (2 Months)",
      description:
        "Finished an intensive program on Deep Learning, Large Language Models (LLMs), and applied Mathematics & Statistics for ML, gaining practical skills in model training and evaluation.",
    },
  ],

  certifications: [
    "AI Upskilling Certification — My Job Grow (Aug 2025). Covered Deep Learning, LLMs, NLP, and Mathematics for ML.",
    "Active LeetCode practitioner — solved 50+ DSA problems, strengthening problem-solving in arrays, strings, and algorithms.",
    "Active member of College Coding Club — weekly coding challenges, peer reviews, and tech community engagement.",
  ],

  contact: {
    email: "rishisrivastava28@gmail.com",
    phone: "+91 87264 01753",
    phoneHref: "+918726401753",
    location: "Jaipur, Rajasthan, India",
    timezone: "IST (UTC+5:30)",
    availability: "Open to internships & full-time roles",
  },

  social: {
    github: "https://github.com/RishiShri13",
    linkedin: "https://www.linkedin.com/in/rishi-shrivastava-ab4432323",
    leetcode: "https://leetcode.com/u/RishiShri13/",
  },

  resumeUrl: "/Rishi_Shrivastava_Resume.pdf",

  images: {
    hero: "/images/profile.png",
  },
};

export type Portfolio = typeof portfolio;
