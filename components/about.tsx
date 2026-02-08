"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const technologies = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React / Next.js",
  "React Native",
  "Node.js",
  "Python",
  "MongoDB",
  "PostgreSQL",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div
            className={`flex items-center gap-4 mb-12 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground whitespace-nowrap">
              <span className="text-primary font-mono text-lg mr-2">01.</span>
              About Me
            </h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div
              className={`lg:col-span-3 space-y-5 transition-all duration-700 delay-100 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-muted-foreground leading-relaxed">
                Hello! I&apos;m Parul, a passionate developer who loves building
                things that live on the internet. My interest in web development
                started during my Computer Science studies when I realized the
                power of code to create meaningful experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey began with industrial training at{" "}
                <span className="text-primary">Impinge Solutions</span>, where I
                explored Python and built innovative projects using OpenCV and
                machine learning. I then joined{" "}
                <span className="text-primary">Kochar Tech</span>, a
                product-based MNC, where I worked with enterprise clients like
                Samsung and Airtel.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently, I&apos;m a{" "}
                <span className="text-primary">
                  Junior Full Stack Developer
                </span>{" "}
                at{" "}
                <span className="text-foreground font-medium">
                  MatrixEcho Technologies
                </span>
                , where I craft web and mobile applications using modern
                technologies. I focus on building accessible, inclusive products
                with clean code.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Here are a few technologies I&apos;ve been working with
                recently:
              </p>

              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-mono mt-6">
                {technologies.map((tech, index) => (
                  <li
                    key={tech}
                    className={`flex items-center gap-3 text-muted-foreground transition-all duration-500 ${
                      isVisible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4"
                    }`}
                    style={{ transitionDelay: `${300 + index * 50}ms` }}
                  >
                    <span className="text-primary text-xs">▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`lg:col-span-2 transition-all duration-700 delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative group max-w-sm mx-auto lg:mx-0">
                <div className="relative z-10 rounded-lg overflow-hidden">
                  <div className="aspect-square relative">
                    <Image
                      src="/images/dp.jpeg"
                      alt="Parul Parbhakar"
                      fill
                      className="object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-500" />
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-primary rounded-lg translate-x-5 translate-y-5 -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
