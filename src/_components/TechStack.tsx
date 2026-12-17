import React from "react";

const techStack: { group: string; items: string[] }[] = [
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Redis",
      "Socket.io",
      "JWT",
      "Zod",
      "Swagger",
      "Postman",
      "Jest",
      "OOP",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Redux",
      "RTK Query",
      "React Query",
      "React Hook Form",
      "React Router DOM",
      "Easy-Peasy",
      "React Testing Library",
    ],
  },
  {
    group: "DevOps & Architecture",
    items: [
      "Docker",
      "GitHub Actions CI/CD",
      "NGINX (Reverse Proxy, Load Balancer)",
      "ELK Stack",
      "Git & GitHub",
      "System Design",
      "AI Agentic Workflow",
    ],
  },
];

const TechStack = () => {
  return (
    <div>
      <div className="mt-16">
        <div className="space-y-6">
          {techStack.map(({ group, items }) => (
            <div key={group}>
              <h4 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {group}
              </h4>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border bg-background px-3 py-1 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
