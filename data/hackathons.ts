// ---------------------------------------------------------------------------
// EDIT ME: add a new hackathon by adding a new object to this array.
// `status` drives the small pill badge shown on each card.
// ---------------------------------------------------------------------------

export type Hackathon = {
  id: string;
  status: "Submitted" | "Achieved" | "Qualified" | "Participated" | string;
  name: string;
  org: string;
  description: string;
};

export const hackathons: Hackathon[] = [
  {
    id: "isro-bah-2025",
    status: "Submitted",
    name: "Bharatiya Antariksh Hackathon 2025",
    org: "ISRO · Certificate of Acknowledgement",
    description:
      "Submitted a space-tech concept tackling a real-world problem in space and satellite technology — my first dive into geospatial and space-domain problem solving.",
  },
  {
    id: "Space Apps Challenge Noida 2025",
    status: "Submitted",
    name: "NASA SpaceApps  ",
    org: "NASA · Sept 2025 · Certificate of Acknowledgement",
    description:
      "It is a local chapter of the world's largest annual global hackathon held on October 4 – 5, 2025. It brought together local coders, scientists, and innovators to build creative solutions for space and Earth science challenges using open data.",
  },
  {
    id: "codefiesta-4",
    status: "Achieved",
    name: "CodeFiesta Hackathon 4.0",
    org: "Global Institute of Technology, Jaipur · Oct 2025 · 24hr",
    description:
      "A 24-hour build sprint that ended with a Certificate of Achievement — shipping under a hard deadline alongside a live team.",
  },
  {
    id: "adobe-india",
    status: "Qualified",
    name: "Adobe India Hackathon",
    org: "via Unstop · Team Eager Eagles, GIT Jaipur",
    description:
      "Cleared Round 1 — MCQ assessment plus a live coding round — competing as part of Team Eager Eagles.",
  },
  {
    id: "gdg-solution-challenge",
    status: "Participated",
    name: "GDG Solution Challenge",
    org: "Google Developer Groups on Campus · Hack2skill · ID 2025H2S01GSC-P04559",
    description:
      "Took part in Google Developer Groups' Solution Challenge, building toward a real-world problem statement under the Hack2skill program.",
  },
];
