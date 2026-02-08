"use client";

import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socialLinks = [
  {
    href: "https://github.com/nutter-toolbox",
    icon: Github,
    label: "GitHub",
  },
  {
     href:"https://linkedin.com/in/parulparbhakar-dev",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/parulparbhakar",
    icon: Twitter,
    label: "Twitter",
  },
  {
    href: "mailto:parulp8800@gmail.com",
    icon: Mail,
    label: "Email",
  },
];

export function Footer() {
  return (
    <footer className="py-8">
      <div className="container mx-auto px-6 lg:px-24">
        {/* Mobile social links - shown only on small screens */}
        <div className="flex justify-center gap-6 mb-6 lg:hidden">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
                aria-label={social.label}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href="https://github.com/nutter-toolbox/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors text-sm font-mono group"
          >
            <span className="group-hover:text-primary transition-colors">
              Designed & Built by Parul Parbhakar
            </span>
          </a>
          <p className="text-muted-foreground/50 text-xs font-mono mt-2">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
