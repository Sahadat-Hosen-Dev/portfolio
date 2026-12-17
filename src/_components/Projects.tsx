"use client";

import React from "react";
import { Clock, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Project {
  name: string;
  description: string;
  image: string; // URL or imported image
  liveUrl: string;
  gitHubLink?: string | null;
  duration: number;
}

const projects: Project[] = [
  {
    name: "Sureline Health",
    description:
      "A MERN-stack healthcare platform connecting patients, doctors, health hubs and admins through secure, role-based dashboards. Supports appointment booking, real-time video consultations, prescriptions and promo-code rewards.",
    image: "/project-surelineHealth.png",
    liveUrl: "https://www.surelinehealth.com/",
    gitHubLink: null,
    duration: 6,
  },
  {
    name: "Library Management System",
    description:
      "A complete web application to manage library books, users, reviews, and book issues. Users can explore the list of books, provide reviews, and issue books, while admins have full control over book, user, and review management.",
    image: "/lms.png",
    liveUrl: "#",
    gitHubLink: "#",
    duration: 8,
  },
  {
    name: "Employee Management System",
    description:
      "A role-based web application where admins can manage employees and tasks. Employees can log in, view assigned tasks, submit results with files/images, and receive feedback from admins. The system ensures smooth communication and task tracking between admin and employees.",
    image: "/emsPhoto.png",
    liveUrl: "#",
    gitHubLink: "#",
    duration: 7,
  },
];

const hasLink = (url?: string | null): url is string => !!url && url !== "#";

const ProjectCard = ({ project }: { project: Project }) => {
  const hasLive = hasLink(project.liveUrl);
  const hasSource = hasLink(project.gitHubLink);

  return (
    <Card className="group h-full gap-0 overflow-hidden py-0 shadow-zinc-950/5 sm:gap-0 sm:py-0">
      {/* Browser-style preview */}
      <div className="border-b">
        <div className="flex items-center gap-1.5 border-b bg-muted/50 px-3 py-2">
          <span className="size-2.5 rounded-full bg-red-400/70" />
          <span className="size-2.5 rounded-full bg-yellow-400/70" />
          <span className="size-2.5 rounded-full bg-green-400/70" />
        </div>
        <div
          role="img"
          aria-label={`${project.name} screenshot`}
          className="h-64 bg-cover bg-top transition-all duration-[4000ms] group-hover:bg-bottom sm:h-72"
          style={{ backgroundImage: `url(${project.image})` }}
        />
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold">{project.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
            <Clock className="size-3" aria-hidden />
            {project.duration} months
          </span>
        </div>

        <p className="text-sm text-muted-foreground">{project.description}</p>

        {/* Actions pinned to the bottom */}
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t pt-4">
          {hasLive && (
            <Button
              asChild
              size="sm"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink aria-hidden />
                Live Demo
              </a>
            </Button>
          )}
          {hasSource && (
            <Button asChild size="sm" variant="outline">
              <a
                href={project.gitHubLink as string}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github aria-hidden />
                Source Code
              </a>
            </Button>
          )}
          {!hasLive && !hasSource && (
            <span className="text-sm text-muted-foreground">
              Private / client project
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Projects
          </h2>
          <p className="mt-3 text-muted-foreground">
            Real-world applications I have designed, built and shipped.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
