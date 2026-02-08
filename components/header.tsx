"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About", number: "01" },
  { href: "#experience", label: "Experience", number: "02" },
  { href: "#projects", label: "Projects", number: "03" },
  { href: "#skills", label: "Skills", number: "04" },
  { href: "#contact", label: "Contact", number: "05" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-lg shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <nav className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity opacity-0 animate-fade-in"
          >
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary"
            >
              <polygon
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                points="21,2 40,12 40,32 21,42 2,32 2,12"
              />
              <text
                x="50%"
                y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill="currentColor"
                className="text-lg font-mono font-bold"
              >
                P
              </text>
            </svg>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors opacity-0 animate-fade-in",
                  `stagger-${index + 1}`
                )}
              >
                <span className="text-primary font-mono text-xs mr-1">
                  {link.number}.
                </span>
                {link.label}
              </Link>
            ))}
            <div className="ml-4 opacity-0 animate-fade-in stagger-5">
              <ThemeToggle />
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="ml-2 opacity-0 animate-fade-in stagger-6 bg-transparent"
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="relative z-50"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation - Full Screen Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-background/95 backdrop-blur-lg md:hidden transition-all duration-300 flex items-center justify-center",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-2xl font-medium text-foreground hover:text-primary transition-all duration-300",
                mobileMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              )}
              style={{ transitionDelay: mobileMenuOpen ? `${index * 50}ms` : "0ms" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="text-primary font-mono text-lg mr-2">
                {link.number}.
              </span>
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            variant="outline"
            size="lg"
            className={cn(
              "mt-4 bg-transparent transition-all duration-300",
              mobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: mobileMenuOpen ? "250ms" : "0ms" }}
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Resume
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
