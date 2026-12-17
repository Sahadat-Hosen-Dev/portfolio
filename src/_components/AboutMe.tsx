"use client";

import { FC } from "react";
import {
  Activity,
  Briefcase,
  Container,
  Gauge,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import IntegrationsSection from "@/components/integrations-4";
import TechStack from "./TechStack";

type ProblemSolution = {
  id: number;
  title: string;
  problem: string;
  solution: string;
  extraInsight?: string;
};

const problemsAndSolutions: ProblemSolution[] = [
  {
    id: 1,
    title: "Performance Issue in REST API",
    problem:
      "While building a REST API with Node.js, Express, and MongoDB, the API response time was very slow when handling large datasets.",
    solution:
      "I implemented pagination and added MongoDB indexing to optimize query performance. This significantly reduced load times.",
    extraInsight:
      "I also explored query optimization, lean queries in Mongoose, and considered using Redis caching for further performance improvements.",
  },
  {
    id: 2,
    title: "Authentication Security Issue",
    problem:
      "Initially, I used JWT authentication without email verification, which created potential security risks.",
    solution:
      "I integrated email verification using Nodemailer with SMTP. Now, only verified users can access their accounts, improving security.",
    extraInsight:
      "I also applied best practices like password hashing with bcrypt, refresh tokens, and role-based access control (RBAC).",
  },
  {
    id: 3,
    title: "Choosing the Right Framework for SEO & Performance",
    problem:
      "Most of my early projects were built with React.js. While great for dashboards and frequently updated data, it was not suitable for SEO and rarely changing content like blogs or portfolios.",
    solution:
      "I switched to Next.js and leveraged SSR, SSG, and ISR to build fast, SEO-friendly, and scalable websites.",
    extraInsight:
      "I also used image optimization, code splitting, and metadata handling in Next.js to further boost performance and SEO rankings.",
  },
];

const quickFacts: { icon: LucideIcon; label: string; value: string }[] = [
  {
    icon: MapPin,
    label: "Location",
    value: "Kishoreganj, Dhaka, Bangladesh",
  },
  {
    icon: Briefcase,
    label: "Experience",
    value: "3+ Years (Professional)",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Sc. in Computer Science & Engineering",
  },
  { icon: Target, label: "Focus", value: "MERN Stack & System Design" },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "MERN", label: "Core Stack" },
  { value: "Docker + CI/CD", label: "Automated Deployments" },
  { value: "System Design", label: "Architecture Mindset" },
];

const approach: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Gauge,
    title: "Performance First",
    text: "Redis caching, MongoDB indexing, pagination and lean queries to cut loading time and keep APIs fast.",
  },
  {
    icon: Activity,
    title: "Observability",
    text: "ELK Stack logging and monitoring so issues are found and fixed quickly in production.",
  },
  {
    icon: Container,
    title: "Automated Delivery",
    text: "Docker and GitHub Actions CI/CD pipelines that deploy to a VPS behind an NGINX reverse proxy.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Default",
    text: "JWT authentication, bcrypt, refresh tokens, RBAC, Zod validation and email verification.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    text: "Clean OOP, modular design and event-driven thinking, with Socket.io for real-time features.",
  },
  {
    icon: Users,
    title: "Customer-Focused",
    text: "Turning real customer problems into reliable, maintainable solutions backed by Swagger docs and Jest tests.",
  },
];

const experiencePoints = [
  "Built end-to-end MERN applications: eCommerce platforms, admin dashboards, API integrations and real-time apps.",
  "Owned the full lifecycle: planning, database design, authentication, API development and deployment.",
  "Shipped with Docker and CI/CD pipelines on a VPS, with monitoring through the ELK Stack.",
  "Optimized performance with caching, indexing and query tuning.",
];

const IconBadge = ({ icon: Icon }: { icon: LucideIcon }) => (
  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
    <Icon className="size-5" aria-hidden />
  </div>
);

const SectionTitle = ({ children }: { children: string }) => (
  <h3 className="mb-6 text-2xl font-semibold tracking-tight">{children}</h3>
);

const AboutMe: FC = () => {
  return (
    <section id="about" className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            About Me
          </h2>
          <p className="mt-3 text-muted-foreground">
            Full Stack Engineer who builds fast, scalable and production-ready
            systems.
          </p>
        </div>

        {/* Intro + quick facts */}
        <div className="mt-20 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div className="space-y-4 leading-relaxed">
            <p>
              Assalamu Alaykum, I&apos;m{" "}
              <span className="font-semibold">Sahadat Hosen</span>, a Full Stack
              Developer specializing in the MERN stack with 3+ years of
              professional experience. I design, build and ship production-ready
              applications, with a strong focus on performance, reliability and
              solving real customer problems.
            </p>
            <p className="text-muted-foreground">
              I take ownership from end to end: planning and database design,
              APIs and user interfaces, then deployment and monitoring. Clean
              code, user-focused design and measurable performance guide every
              project I build.
            </p>
          </div>

          <Card className="shadow-zinc-950/5">
            <CardContent className="space-y-4">
              {quickFacts.map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <IconBadge icon={icon} />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                      {label}
                    </p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Stat tiles */}
        <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border bg-background p-4 text-center"
            >
              <p className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl dark:from-blue-400 dark:to-cyan-300">
                {value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* How I engineer */}
        <div className="mt-30">
          <SectionTitle>How I Engineer</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approach.map(({ icon, title, text }) => (
              <Card key={title} className="shadow-zinc-950/5">
                <CardHeader className="flex items-center gap-3">
                  <IconBadge icon={icon} />
                  <h4 className="font-medium">{title}</h4>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education + experience */}
        <div className="mt-40 grid gap-6 md:grid-cols-2">
          <Card className="shadow-zinc-950/5">
            <CardHeader className="flex items-center gap-3">
              <IconBadge icon={GraduationCap} />
              <h3 className="text-lg font-semibold">Education</h3>
            </CardHeader>
            <CardContent>
              <p className="font-medium">
                B.Sc. in Computer Science &amp; Engineering
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Gono Bishwabidyalay, Savar, Dhaka
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-zinc-950/5">
            <CardHeader className="flex items-center gap-3">
              <IconBadge icon={Briefcase} />
              <h3 className="text-lg font-semibold">
                Experience: 3+ Years (Professional)
              </h3>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {experiencePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <IntegrationsSection></IntegrationsSection>
      </div>
    </section>
  );
};

export default AboutMe;
