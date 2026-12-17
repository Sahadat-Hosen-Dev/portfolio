import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  CirclePlay,
  Download,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
// import WorkflowAnimation from "@/_components/WorkflowAnimation";

const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "System Design",
  "DSA",
  "Fimilior with SEO-FRIENDLY Next.js",
  "Agentic AI Workflow",
  "CI/CD Pipeline with GITHUB ACTION",
];

const socials = [
  { label: "FACEBOOK", href: "https://www.facebook.com/", icon: Facebook },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/sahadathosendev",
    icon: Linkedin,
  },
  {
    label: "GITHUB",
    href: "https://github.com/Sahadat-Hosen-Dev",
    icon: Github,
  },
  { label: "TWITER", href: "", icon: Twitter },
  { label: "YOUTUBE", href: "", icon: Youtube },
  { label: "INSTRAGRAM", href: "", icon: Instagram },
];

export default function HeroSection() {
  return (
    <main className="overflow-x-hidden">
      <section className="relative isolate">
        {/* Decorative background: faint grid + soft glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[3.5rem_3.5rem] opacity-70 mask-[radial-gradient(ellipse_at_center,black_15%,transparent_70%)]" />
          <div className="absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl sm:size-[36rem] lg:left-[72%]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 md:pb-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-28 lg:pt-40">
          {/* Left: text */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
              Hi, I am{" "}
              <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                Sahadat Hosen
              </span>
            </h1>

            <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 lg:justify-start">
              {roles.map((role) => (
                <li
                  key={role}
                  className="rounded-full border bg-background/70 px-3 py-1 text-sm text-muted-foreground backdrop-blur sm:text-base"
                >
                  {role}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-blue-600 px-6 text-base text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700"
              >
                <a
                  href="https://github.com/user-attachments/files/22057446/Sahadat_Hosen_Resume.pdf"
                  download="Sahadat_Hosen_Resume.pdf"
                >
                  <Download />
                  Resume
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="rounded-full bg-green-500 px-6 text-base font-semibold text-white shadow-lg shadow-green-500/20 hover:bg-green-600"
              >
                <a
                  href="https://calendly.com/sahadathosen-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarDays />
                  Book 1:1 Call
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-6 text-base"
              >
                <Link href="/">
                  <CirclePlay />
                  About Me in 60s
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: photo */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            {/* <WorkflowAnimation name="Sahadat" glasses></WorkflowAnimation> */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-full bg-linear-to-tr from-blue-500/30 via-cyan-400/20 to-transparent blur-2xl"
              />
              <div className="relative rounded-full bg-linear-to-tr from-blue-600 to-cyan-400 p-1 shadow-2xl shadow-blue-500/20">
                <Image
                  src="/topu.png"
                  alt="Abstract Object"
                  height={300}
                  width={300}
                  priority
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 256px, 208px"
                  className="size-52 rounded-full bg-white object-cover sm:size-64 lg:size-[300px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social strip */}
      <section className="pb-12 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-3 rounded-2xl border bg-background p-3 md:flex-row md:gap-6 md:py-2 md:pl-6 md:pr-2">
            <h4 className="shrink-0 text-base font-semibold">
              Let&apos;s Connect
            </h4>
            <div className="relative w-full min-w-0 flex-1 py-1 md:border-l md:pl-2">
              <InfiniteSlider speedOnHover={10} speed={40} gap={12}>
                {socials.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    target="_blank"
                    href={href}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-blue-500/50 hover:text-foreground"
                  >
                    <Icon className="size-4" aria-hidden />
                    {label}
                  </Link>
                ))}
              </InfiniteSlider>

              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-background md:left-2 md:w-16"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-background md:w-16"></div>
              <ProgressiveBlur
                className="pointer-events-none absolute left-0 top-0 h-full w-10 md:left-2 md:w-16"
                direction="left"
                blurIntensity={1}
              />
              <ProgressiveBlur
                className="pointer-events-none absolute right-0 top-0 h-full w-10 md:w-16"
                direction="right"
                blurIntensity={1}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
