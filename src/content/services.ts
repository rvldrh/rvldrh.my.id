import type { Service } from "./types";

/** The three services from the old "What I do" section. */
export const services: Service[] = [
  {
    id: "web",
    title: "Web Development",
    icons: ["/skills/redux.svg", "/skills/react.svg", "/skills/nextjs.png", "/skills/html.svg", "/skills/css.svg"],
    shortDescription: "Websites and web apps that look sharp and stay easy to use.",
    description:
      "From simple company sites to complex dashboards and e-commerce, built with current frameworks so every page is fast, responsive and search-friendly.",
  },
  {
    id: "backend",
    title: "Backend Development",
    icons: ["/skills/socket-io.png", "/skills/docker.png", "/skills/nodejs.svg", "/skills/express.svg", "/skills/aws.svg"],
    shortDescription: "APIs and databases that hold up under real use.",
    description:
      "Database structures, APIs and server setup tuned for performance, security and growth, so the app keeps up with traffic and complex data.",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    icons: ["/images/collaboration.png", "/skills/dribble.png", "/skills/figma.png", "/skills/canva.png", "/images/analytical-skills.png"],
    shortDescription: "Clear goals, the right audience and a plan to get there.",
    description:
      "Working with you on goals, target users and a roadmap, from product ideas and market research to wireframes and prototypes that match your business strategy.",
  },
];
