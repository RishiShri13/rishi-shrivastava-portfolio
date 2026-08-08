// ---------------------------------------------------------------------------
// EDIT ME: add a new project by adding a new object to this array.
// - `image` should point to a file inside /public/projects/
// - `liveUrl` is optional — only set it if a real deployment exists.
//   When present, the button reads "View Live"; otherwise "View on GitHub".
// - `detail` powers the fullscreen Project Detail Modal (Problem, Solution,
//   Architecture, Features, Challenges, Timeline, Contribution, Gallery).
//   `gallery` is optional — omit it (or leave it empty) to fall back to the
//   card's `image`.
// ---------------------------------------------------------------------------

export type ProjectDetail = {
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  challenges: string[];
  timeline?: string;
  contribution: string;
  gallery?: string[];
};

export type Project = {
  id: string;
  number: string;
  name: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  detail: ProjectDetail;
};

export const projects: Project[] = [
  {
    id: "quantedge",
    number: "01",
    name: "QuantEdge",
    description:
      "A full-stack cryptocurrency futures trading platform with portfolio monitoring, trading analytics, and a responsive dashboard. Built modular trading services with Binance integration, automated trading workflows, REST API endpoints, and unit tests with Pytest for reliability.",
    stack: ["Python", "FastAPI", "React.js", "TypeScript", "Pytest"],
    githubUrl: "https://github.com/RishiShri13/QuantEdge-Futures-Trading-Bot",
    image: "/projects/quantedge.jpeg",
    detail: {
      overview:
        "QuantEdge is a full-stack platform for monitoring and automating cryptocurrency futures trading on the Binance Futures Testnet, pairing a Python/FastAPI backend with a React + TypeScript dashboard.",
      problem:
        "Tracking open positions, PnL, and market data across separate exchange tools and spreadsheets is slow and error-prone, and there was no single dashboard to monitor a futures portfolio or trigger trading workflows in one place.",
      solution:
        "A modular FastAPI backend exposes REST endpoints for account data, positions, and trade execution against the Binance Futures Testnet API, while a React/TypeScript dashboard consumes those endpoints to render live portfolio state and trading analytics.",
      architecture:
        "The backend is split into isolated service modules (market data, trading, portfolio) behind FastAPI routers, keeping exchange-integration logic separate from the API layer. The frontend is a component-driven React/TypeScript app that talks to the backend purely over REST, so either side can evolve independently.",
      features: [
        "Live portfolio and position monitoring dashboard",
        "Binance Futures Testnet integration for safe, real-condition testing",
        "Modular trading service layer with REST API endpoints",
        "Automated trading workflow support",
        "Pytest unit test coverage across core trading services",
      ],
      challenges: [
        "Structuring exchange-integration code so trading logic stays testable and isolated from API/routing concerns",
        "Keeping the dashboard's portfolio view accurate as positions update from testnet market activity",
        "Designing REST endpoints general enough to support both manual dashboard use and automated workflows",
      ],
      timeline: "Built independently as a portfolio project, developed in phases from core trading services to a full dashboard.",
      contribution:
        "Designed and built the entire stack solo — backend trading services, REST API, Pytest test suite, and the React/TypeScript frontend dashboard.",
    },
  },
  {
    id: "password-strength-checker",
    number: "02",
    name: "Password Strength Checker",
    description:
      "A Python security tool that evaluates passwords against four validation criteria — length, numbers, symbols, and case sensitivity — and classifies the result into three strength levels.",
    stack: ["Python", "String Manipulation", "Cybersecurity"],
    githubUrl: "https://github.com/RishiShri13/Password-Strength",
    image: "/projects/password-strength.jpeg",
    detail: {
      overview:
        "A command-line Python tool that scores password strength against common security criteria and reports a clear strength rating.",
      problem:
        "Many people reuse weak passwords without a simple way to check, in plain terms, whether a password actually meets basic security criteria before using it.",
      solution:
        "The tool runs a password through four checks — minimum length, presence of numbers, presence of symbols, and mixed case — and combines the results into a Weak / Medium / Strong classification.",
      architecture:
        "A single Python module with independent validation functions per criterion, composed together so each rule can be tested or extended (e.g. adding a dictionary-word check) without touching the others.",
      features: [
        "Length validation against a configurable minimum",
        "Checks for digits, symbols, and mixed-case characters",
        "Three-tier strength classification (Weak / Medium / Strong)",
        "Simple, dependency-free Python — runs anywhere Python does",
      ],
      challenges: [
        "Balancing simplicity with enough criteria to give a genuinely useful strength signal",
        "Designing the scoring logic so it's easy to extend with new rules later",
      ],
      contribution: "Designed and implemented the full tool independently, including the validation logic and classification scheme.",
    },
  },
  {
    id: "multiplayer-dice-game",
    number: "03",
    name: "Multiplayer Dice Game",
    description:
      "A turn-based Python game featuring multiplayer support, automated score tracking, randomized dice simulation via Python's random module, and winner determination logic.",
    stack: ["Python", "Random Module", "Game Logic"],
    githubUrl: "https://github.com/RishiShri13/Multiplayer-Dice-Game",
    image: "/projects/dice-game.jpeg",
    detail: {
      overview:
        "A turn-based, multiplayer dice game built in Python with automated scorekeeping and winner determination.",
      problem:
        "A simple way to explore turn-based game logic, state tracking across multiple players, and randomness handling in Python without any UI framework overhead.",
      solution:
        "Each player takes turns rolling simulated dice via Python's `random` module; the game tracks running scores per player and automatically determines a winner once the end condition is reached.",
      architecture:
        "Core game loop separates turn management, score tracking, and win-condition logic into distinct functions, making it straightforward to add rules (like custom dice counts or target scores) without restructuring the game loop.",
      features: [
        "Multiplayer turn-based gameplay",
        "Randomized dice rolls via Python's random module",
        "Automated running score tracking per player",
        "Winner determination logic once the game ends",
      ],
      challenges: [
        "Keeping turn order and score state consistent as the number of players changes",
        "Writing win-condition logic that generalizes cleanly rather than being hardcoded to two players",
      ],
      contribution: "Built independently as a foundational exercise in Python game logic and state management.",
    },
  },
];
