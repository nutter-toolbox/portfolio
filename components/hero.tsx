"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float stagger-2" />
      </div>

      {/* Left sidebar social links - Desktop only */}
      <div className="fixed left-8 bottom-0 hidden lg:flex flex-col items-center gap-6 opacity-0 animate-fade-in stagger-5">
        <a
          href="https://github.com/nutter-toolbox"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
          aria-label="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://linkedin.com/in/parulparbhakar-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href="mailto:parulp8800@gmail.com"
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
          aria-label="Email"
        >
          <Mail className="h-5 w-5" />
        </a>
        <div className="w-px h-24 bg-muted-foreground/30" />
      </div>

      {/* Right sidebar email - Desktop only */}
      <div className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center gap-6 opacity-0 animate-fade-in stagger-5">
        <a
          href="mailto:parulp8800@gmail.com"
          className="text-muted-foreground hover:text-primary transition-colors text-xs font-mono tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          parulp8800@gmail.com
        </a>
        <div className="w-px h-24 bg-muted-foreground/30" />
      </div>

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="max-w-2xl lg:flex-1">
            <p className="text-primary font-mono text-sm mb-6 opacity-0 animate-fade-in-up stagger-1">
              Hi, my name is
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 opacity-0 animate-fade-in-up stagger-2">
              <span className="text-foreground text-balance">
                Parul Parbhakar.
              </span>
            </h1>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-muted-foreground mb-8 opacity-0 animate-fade-in-up stagger-3">
              <span className="text-balance">I build things for the web.</span>
            </h2>

            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mb-12 leading-relaxed opacity-0 animate-fade-in-up stagger-4">
              I&apos;m a{" "}
              <span className="text-primary font-medium">
                Full Stack Developer
              </span>{" "}
              specializing in building exceptional digital experiences.
              Currently focused on crafting accessible, human-centered products
              at{" "}
              <a
                href="#experience"
                className="text-primary hover:underline underline-offset-4"
              >
                MatrixEcho Technologies
              </a>
              .
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12 opacity-0 animate-fade-in-up stagger-5">
              <Button asChild size="lg" className="group px-8">
                <a href="#projects">
                  Check out my work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 bg-transparent"
              >
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </Button>
            </div>

            {/* Mobile social links */}
            <div className="flex items-center gap-6 lg:hidden opacity-0 animate-fade-in-up stagger-6">
              <a
                href="https://github.com/nutter-toolbox"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="/in/parulparbhakar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:parulp8800@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
          </a>  
            </div>
          </div>

          {/* Profile Image */}
          <div className="opacity-0 animate-fade-in-up stagger-4 lg:flex-shrink-0">
            <div className="relative group">
              <div className="relative z-10 rounded-2xl overflow-hidden w-64 h-64 sm:w-80 sm:h-80">
                <Image
                  src="/images/dp.jpeg"
                  alt="Parul Parbhakar"
                  fill
                  className="object-cover transition-all duration-500"  
                  priority
                />
                <div className="absolute inset-0 hover:bg-transparent transition-all duration-500" />
              </div>
              <div className="absolute inset-0 border-2 border-primary rounded-2xl translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in stagger-6">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs font-mono">scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
