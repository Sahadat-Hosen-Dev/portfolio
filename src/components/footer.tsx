"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sahadathosendev",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Sahadat-Hosen-Dev",
    icon: Github,
  },
];

export default function FooterSection() {
  const pathname = usePathname();
  const isBlogsPage = pathname === "/blogs";
  const links = [
    { title: "Home", href: "/" },
    { title: "Service", href: "#service", isActive: isBlogsPage },
    { title: "About", href: "#about", isActive: isBlogsPage },
    { title: "Skills", href: "#skills", isActive: isBlogsPage },
    { title: "Projects", href: "#projects", isActive: isBlogsPage },
    { title: "Contact", href: "#contact", isActive: isBlogsPage },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-10 text-center md:grid-cols-[1.5fr_1fr_1fr] md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link
              href="/"
              aria-label="go home"
              className="text-2xl font-bold tracking-tight"
            >
              SAHADAT<span className="text-blue-500">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Full Stack Developer building fast, scalable and production-ready
              web applications with the MERN stack and Next.js.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-blue-500/50 hover:text-foreground"
                >
                  <Icon className="size-5" aria-hidden />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-3 gap-x-4 gap-y-3 text-sm md:grid-cols-2">
              {links.map((link) => (
                <li key={link.title}>
                  {link.isActive ? (
                    <span className="cursor-not-allowed text-muted-foreground/50">
                      {link.title}
                    </span>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-muted-foreground duration-150 hover:text-foreground"
                    >
                      {link.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Call to action */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Let&apos;s Work Together
            </h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Have a project in mind? Book a free 1:1 call and let&apos;s talk
              about it.
            </p>
            <Button
              asChild
              className="mt-5 bg-green-500 text-white hover:bg-green-600"
            >
              <Link
                href="https://calendly.com/sahadathosen-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarDays aria-hidden />
                Book 1:1 Call
              </Link>
            </Button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t pt-6 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Sahadat Hosen. All rights reserved.
          </p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
