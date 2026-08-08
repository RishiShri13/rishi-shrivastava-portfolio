// ---------------------------------------------------------------------------
// EDIT ME: each entry becomes one slide in the "What I Build" horizontal
// scroller. `upcoming: true` renders the card with a dashed border and an
// "On my radar" tag — use it for trends you're tracking rather than
// technologies you currently claim as a skill.
// ---------------------------------------------------------------------------

export type StackCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  upcoming?: boolean;
};

export const techStack: StackCategory[] = [
  {
    id: "ai-llm",
    number: "01",
    title: "AI & LLM Applications",
    description:
      "Building applications on top of large language models — from retrieval-augmented pipelines to agent orchestration with LangChain and MCP.",
    tags: ["LLMs", "LangChain", "RAG", "MCP", "Agno"],
  },
  {
    id: "ml-dl",
    number: "02",
    title: "Machine Learning & Deep Learning",
    description:
      "Grounded in the mathematics and statistics behind model training — applying deep learning fundamentals from an intensive upskilling program to real evaluation problems.",
    tags: ["Deep Learning", "NLP", "Generative AI", "Math & Statistics"],
  },
  {
    id: "automation-infra",
    number: "03",
    title: "Automation & AI Infrastructure",
    description:
      "Wiring together automated workflows and API integrations so AI systems can act, not just answer — using n8n for orchestration and MCP for tool access.",
    tags: ["N8N", "API Integration", "Automation", "MCP"],
  },
  {
    id: "ml-libraries",
    number: "04",
    title: "ML Libraries & Tooling",
    description:
      "The working toolkit behind every model and dataset — from data wrangling to training and pretrained model access.",
    tags: ["NumPy", "Pandas", "Hugging Face", "TensorFlow", "PyTorch"],
  },
  {
    id: "software-engineering",
    number: "05",
    title: "Software Engineering",
    description:
      "Full-stack Python development with a focus on reliability — REST APIs, automated tests, and clean data structures underneath every feature.",
    tags: ["Python", "FastAPI", "DSA", "OOPs", "SDLC", "DBMS"],
  },
  {
    id: "frontend-tools",
    number: "06",
    title: "Frontend & Tools",
    description:
      "Shipping the interface layer too — React and TypeScript on the frontend, Git and Linux underneath everything.",
    tags: ["JavaScript", "React.js", "TypeScript", "HTML/CSS", "Git", "Linux/Unix"],
  },
  {
    id: "agentic-ai",
    number: "07",
    title: "Agentic AI & Multi-Agent Systems",
    description:
      "Where AI is heading next: autonomous agents that plan, use tools, and collaborate with each other rather than just answering prompts. Actively exploring this beyond my current MCP/n8n work as it becomes the default way AI systems get built toward 2028.",
    tags: ["On my radar", "Agent Orchestration", "Tool-Use LLMs"],
    upcoming: true,
  },
  {
    id: "multimodal-edge",
    number: "08",
    title: "Multimodal & On-Device AI",
    description:
      "Models that reason across text, vision, and audio together, and increasingly run efficiently on-device rather than only in the cloud. A direction I'm following closely as inference gets cheaper and edge hardware gets stronger.",
    tags: ["On my radar", "Multimodal Models", "Edge Inference"],
    upcoming: true,
  },
  {
    id: "ai-native-engineering",
    number: "09",
    title: "AI-Native Software Engineering",
    description:
      "The shift from writing every line by hand to directing AI collaborators inside the dev workflow — spec-driven, agent-assisted, continuously evaluated. I want my engineering practice to grow into this as it becomes standard by 2028.",
    tags: ["On my radar", "AI Pair Engineering", "Continuous Eval"],
    upcoming: true,
  },
];
