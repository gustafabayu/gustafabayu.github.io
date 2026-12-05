export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  outcome?: string;
  links: {
    demo?: string;
    github?: string;
    case_study?: string;
  };
};

export const projects: Project[] = [
  {
    id: "huntbazaar",
    name: "Huntbazaar 2026",
    category: "Laravel platform",
    description: "Invitation-only event registration with secure links, attendee preferences, admin management, and queued notifications.",
    role: "Full-stack development",
    technologies: ["Laravel", "Blade", "Queues"],
    outcome: "Secure registration and administration for a 2026 event.",
    links: {
      github: "https://github.com/gustafabayu/huntbazaar-invitation-registration",
    },
  },
  {
    id: "go-bookstore",
    name: "Go Bookstore",
    category: "REST API",
    description: "A book management REST API in Go backed by MySQL, with a small persistence layer and straightforward handlers.",
    role: "Backend development",
    technologies: ["Go", "MySQL"],
    links: {
      github: "https://github.com/gustafabayu/go-bookstore",
    },
  },
  {
    id: "spring-adminhr",
    name: "Spring Admin HR",
    category: "REST API",
    description: "A Spring Boot and PostgreSQL REST API for structured administration, organized around conventional backend layering.",
    role: "Backend development",
    technologies: ["Java", "Spring", "PostgreSQL"],
    links: {
      github: "https://github.com/gustafabayu/spring-adminhr",
    },
  },
  {
    id: "microservice-order",
    name: "Go Order Microservice",
    category: "Microservice",
    description: "An order service in Go with Chi and Redis, split around clear service boundaries and separate storage.",
    role: "Backend development",
    technologies: ["Go", "Chi", "Redis"],
    links: {
      github: "https://github.com/gustafabayu/go-miserv-order",
    },
  },
  {
    id: "spring-membership",
    name: "Spring Membership",
    category: "REST API",
    description: "A membership REST service in Java and Spring, documented with OpenAPI and structured for maintenance.",
    role: "Backend development",
    technologies: ["Java", "Spring", "OpenAPI"],
    links: {
      github: "https://github.com/gustafabayu/spring-membership",
    },
  },
];

export type ProjectCategory = {
  name: string;
  slug: string;
  count: number;
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const projectCategories: ProjectCategory[] = Array.from(
  projects
    .reduce((counts, project) => {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
      return counts;
    }, new Map<string, number>())
    .entries()
)
  .map(([name, count]) => ({ name, slug: toSlug(name), count }))
  .sort((a, b) => a.name.localeCompare(b.name));
