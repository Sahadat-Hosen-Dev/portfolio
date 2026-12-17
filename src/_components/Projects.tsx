"use client";

import React, { useState } from "react";
import { ChevronDown, Clock, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Project {
  name: string;
  description: string;
  image: string; // URL or imported image
  liveUrl: string;
  gitHubLink?: string | null;
  duration: number;
  caseStudyLink: string;
  tackStack: string[];
  features: { title: string }[];
}

const projects: Project[] = [
  {
    name: "Sureline Health",
    description:
      "SurelineHealth.com is a full-featured healthcare management platform built with the MERN stack. It connects patients, doctors, health hubs, and admins through a secure, role-based system. The platform supports online appointment booking, real-time video consultations, prescription management, and promo code rewards, while providing dedicated dashboards for different user roles. With JWT authentication, admin controls, and activity monitoring, SurelineHealth ensures a safe, efficient, and streamlined digital healthcare experience.",
    image: "/project-surelineHealth.png",
    liveUrl: "https://www.surelinehealth.com/",
    gitHubLink: null,
    caseStudyLink: "#",
    duration: 6,
    tackStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Easy-peasy",
      "Postman",
    ],
    features: [
      {
        title: "JWT-based authentication system with role-based access control",
      },
      { title: "Four user roles: Patient, Doctor, HealthHub, and Admin" },
      {
        title:
          "Patients, healthHubs and doctors can register; doctors must be approved by admin",
      },
      { title: "Dedicated dashboards for Admin and Doctor." },
      {
        title:
          "Patient and HealthHub can manage all activities from profile section.",
      },
      {
        title:
          "Appointment booking by Patient or HealthHub with doctor approval",
      },
      {
        title: "Real-time video consultation system based on schedule and slot",
      },
      { title: "Doctors can generate prescriptions after consultation" },
      { title: "Patients and HealthHubs can view prescriptions securely" },
      { title: "Admin & HealthHub can generate promo codes" },
      { title: "Patient gets 10% discount when using promo code." },
      {
        title: "HealthHub receives 20% reward if anyone uses their promo code.",
      },
      {
        title: "Admin-only forced password reset feature for enhanced control",
      },
      {
        title:
          "Admin can monitor all user and appointment activity in one place",
      },
    ],
  },
  {
    name: "Library Management System",
    description:
      "A complete web application to manage library books, users, reviews, and book issues. Users can explore the list of books, provide reviews, and issue books, while admins have full control over book, user, and review management.",
    image: "/lms.png",
    liveUrl: "#",
    gitHubLink: "#",
    caseStudyLink: "#",
    duration: 8,
    tackStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Swagger"],
    features: [
      { title: "Secure Authentication" },
      { title: "User & Role Management" },
      { title: "Book Management" },
      { title: "Review System" },
      { title: "Book Issue Tracking" },
      { title: "Private Routes" },
    ],
  },
  {
    name: "Employee Management System",
    description:
      "A role-based web application where admins can manage employees and tasks. Employees can log in, view assigned tasks, submit results with files/images, and receive feedback from admins. The system ensures smooth communication and task tracking between admin and employees.",
    image: "/emsPhoto.png",
    liveUrl: "#",
    gitHubLink: "#",
    caseStudyLink: "#",
    duration: 7,
    tackStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Postman"],
    features: [
      { title: "Role-Based Authentication" },
      { title: "Employee Management" },
      { title: "Task Assignment" },
      { title: "Task Submission" },
      { title: "Feedback System" },
      { title: "Employee Dashboard" },
    ],
  },
];

const HIGHLIGHT_COUNT = 3;
const SUMMARY_LENGTH = 160;

const hasLink = (url?: string | null): url is string => !!url && url !== "#";

const summarize = (text: string) => {
  if (text.length <= SUMMARY_LENGTH) return text;
  const cut = text.slice(0, SUMMARY_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" "))}...`;
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [open, setOpen] = useState(false);
  const highlights = project.features.slice(0, HIGHLIGHT_COUNT);
  const moreFeatures = project.features.slice(HIGHLIGHT_COUNT);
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
          className="h-56 bg-cover bg-top transition-all duration-[4000ms] group-hover:bg-bottom"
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

        <p className="text-sm text-muted-foreground">
          {open ? project.description : summarize(project.description)}
        </p>

        <div>
          <p className="mb-2 text-sm font-medium">Key Highlights</p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {highlights.map((feature) => (
              <li key={feature.title}>{feature.title}</li>
            ))}
            {open &&
              moreFeatures.map((feature) => (
                <li key={feature.title}>{feature.title}</li>
              ))}
          </ul>
          {moreFeatures.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              {open ? "Show less" : `View details (+${moreFeatures.length})`}
              <ChevronDown
                className={`size-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tackStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border bg-background px-2.5 py-1 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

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
