import React from "react";
import Link from "next/link";
import {
  CalendarDays,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import ContactForm from "@/components/contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    label: "Phone",
    value: "+8808743837489",
    href: "tel:+8808743837489",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sahadathosen.dev@gmail.com",
    href: "mailto:sahadathosen.dev@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Kishoreganj, Dhaka, Bangladesh",
  },
];

const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sahadathosendev",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/Sahadat-Hosen-Dev",
    icon: Github,
  },
];

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Contact
          </h2>
          <p className="mt-3 text-muted-foreground">
            Have a project or an opportunity in mind? Let&apos;s talk.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Contact info */}
          <Card className="shadow-zinc-950/5">
            <CardContent className="flex h-full flex-col gap-6">
              <div>
                <h3 className="text-2xl font-semibold">
                  Let&apos;s build something great together
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  I&apos;m open to full-time roles, freelance projects and
                  collaborations. Reach out using any of the options below.
                </p>
              </div>

              <ul className="space-y-4">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="break-words text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="break-words text-sm font-medium">
                          {value}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  asChild
                  className="bg-green-500 text-white hover:bg-green-600"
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

                <div className="flex gap-3">
                  {socialLinks.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-blue-500/50 hover:text-foreground"
                    >
                      <Icon className="size-5" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Message form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
