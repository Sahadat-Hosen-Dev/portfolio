"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import {
  Cloud,
  Gauge,
  Layers,
  TrendingUp,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export default function Features() {
  const services = [
    {
      title: "MERN Stack Development",
      logo: "/fullStackLogo.png",
      points: [
        "End-to-end apps with MongoDB, Express, React and Node.js",
        "Secure authentication (JWT) and role-based access control",
        "Clean, scalable and maintainable architecture",
      ],
      example: "LMS or employee management system",
    },
    {
      title: "React Dashboards & Admin Panels",
      logo: "/reactJsLogo.png",
      points: [
        "Data tables, charts, search and filters",
        "Predictable state with Redux / Easy Peasy and validated forms",
        "Responsive, reusable component libraries",
      ],
      example: "Analytics or admin dashboard with live data",
    },
    {
      title: "SEO-Friendly Next.js Websites",
      logo: "/nextJsLogo2.png",
      points: [
        "Server-side rendering (SSR) and static generation (SSG)",
        "Metadata, sitemap and structured data for better rankings",
        "Fast load times and strong Core Web Vitals",
      ],
      example: "Business website, portfolio or blog that ranks on Google",
    },
    {
      title: "REST API & Backend",
      logo: "/backendLogo.png",
      points: [
        "Secure Node.js / Express APIs with validation and error handling",
        "API documentation with Swagger, tested with Postman",
        "Unit and integration testing with Jest",
      ],
      example: "Booking or e-commerce backend API",
    },
    {
      title: "Database Design",
      logo: "/mongodb.png",
      points: [
        "MongoDB and Mongoose schema design",
        "Indexing and aggregation pipelines for fast queries",
        "Data modelling for multi-role applications",
      ],
      example: "User, order and payment data model",
    },
    {
      title: "Docker & CI/CD Pipelines",
      logo: "/docker.png",
      points: [
        "Dockerized apps with Docker Compose",
        "GitHub Actions workflows to build, test and deploy",
        "Automated, repeatable releases with no manual steps",
      ],
      example: "Push to main auto-deploys a MERN app to a VPS",
    },
    {
      title: "Responsive UI Design",
      logo: "/responsiveLogo.png",
      points: [
        "Mobile-first layouts with Tailwind CSS",
        "Consistent experience across devices, with dark mode",
        "Accessible, polished user interfaces",
      ],
      example: "Landing page or dashboard that works on every screen",
    },
  ];

  const systemDesign: ServiceCardProps[] = [
    {
      title: "Application Architecture",
      icon: Layers,
      points: [
        "Layered, modular and microservice-ready design",
        "Clear API contracts and separation of concerns",
        "Design docs and diagrams before coding",
      ],
      example: "Modular monolith that evolves into microservices",
    },
    {
      title: "Performance Optimization",
      icon: Gauge,
      points: [
        "Caching (Redis / CDN) and query optimization",
        "Code-splitting, lazy loading and image optimization",
        "Profiling and load testing to find bottlenecks",
      ],
      example: "Cutting page load time and API response time",
    },
    {
      title: "System Scalability",
      icon: TrendingUp,
      points: [
        "Horizontal scaling with load balancing",
        "Stateless services and database scaling (indexes, replicas)",
        "Designed to handle traffic growth",
      ],
      example: "App that handles a 10x traffic spike",
    },
    {
      title: "Cloud Services",
      icon: Cloud,
      points: [
        "Cloud hosting, storage and managed databases",
        "Cost-aware, secure infrastructure",
        "Containers plus CI/CD for repeatable deployments",
      ],
      example: "MERN app on the cloud with object storage and a managed DB",
    },
    {
      title: "Serverless Architecture",
      icon: Zap,
      points: [
        "Serverless functions with an API gateway",
        "Pay-per-use, auto-scaling backends",
        "Scheduled and webhook-driven tasks",
      ],
      example: "Image-processing or email function triggered on demand",
    },
    {
      title: "Event-Driven Development",
      icon: Workflow,
      points: [
        "Message queues and pub/sub for asynchronous workflows",
        "Decoupled services with retries and failure handling",
        "Real-time updates with WebSockets and events",
      ],
      example: "Order placed triggers email, stock update and notification",
    },
  ];
  return (
    <section
      id="service"
      className="bg-zinc-50 py-10 md:py-20 dark:bg-transparent"
    >
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Services
          </h2>
          <p className="mt-4">
            End-to-end MERN stack development, from UI to deployment.
          </p>
          <Link
            href="https://calendly.com/sahadathosen-dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h4 className="font-bold text-green-500 hover:text-green-600">
              Book 1:1 Call
            </h4>
          </Link>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
          {services.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </div>

        <div className="mt-16 text-center md:mt-24">
          <h2 className="text-balance text-3xl font-semibold lg:text-4xl">
            System Design &amp; Architecture
          </h2>
          <p className="mt-4">
            Designing systems that are fast, scalable and reliable.
          </p>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
          {systemDesign.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ServiceCardProps = {
  title: string;
  points: string[];
  example: string;
  logo?: string;
  icon?: LucideIcon;
};

const ServiceCard = ({
  title,
  points,
  example,
  logo,
  icon: Icon,
}: ServiceCardProps) => (
  <Card className="group shadow-zinc-950/5">
    <CardHeader className="pb-3">
      <CardDecorator>
        {logo ? (
          <Image
            src={logo}
            alt={title}
            width={50}
            height={50}
            className="size-6"
          />
        ) : (
          Icon && <Icon className="size-6" aria-hidden />
        )}
      </CardDecorator>

      <h3 className="mt-6 font-medium">{title}</h3>
    </CardHeader>

    <CardContent>
      <ul className="list-disc space-y-1.5 pl-5 text-left text-sm">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="mt-4 border-t pt-3 text-left text-sm">
        <span className="font-semibold">Example:</span> {example}
      </p>
    </CardContent>
  </Card>
);

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:bg-white/5 dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px]"
    />
    <div
      aria-hidden
      className="bg-radial to-background absolute inset-0 from-transparent to-75%"
    />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">
      {children}
    </div>
  </div>
);
