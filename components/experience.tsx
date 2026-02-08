"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const experiences = [
  {
    company: "MatrixEcho Technologies",
    shortName: "MatrixEcho",
    role: "Junior Full Stack Developer",
    period: "2024 - Present",
    url: "#",
    description: [
      "Develop and maintain web and mobile applications using React Native, Next.js, and Node.js for diverse client projects",
      "Build full-stack solutions implementing RESTful APIs, database integrations, and real-time features with Socket.IO",
      "Collaborate with cross-functional teams following Agile methodologies to deliver high-quality products on schedule",
      "Implement modern UI/UX patterns and ensure applications are responsive, accessible, and performant",
    ],
    tech: ["React Native", "Next.js", "Node.js", "MongoDB", "TypeScript", "Socket.IO"],
  },
  {
    company: "Kochar Tech",
    shortName: "Kochar",
    role: "Full Stack Developer Intern",
    period: "2023 - 2024",
    url: "#",
    description: [
      "Worked on enterprise-level applications for major clients including Samsung and Airtel",
      "Developed and maintained frontend applications using ReactJS, improving user experience and analytics platforms",
      "Built backend services with Express.js and MongoDB, implementing secure authentication and data handling",
      "Participated in code reviews, sprint planning, and collaborated with senior developers on best practices",
    ],
    tech: ["ReactJS", "Express.js", "MongoDB", "Jitsu", "Git", "MERN Stack"],
  },
  {
    company: "Impinge Solutions",
    shortName: "Impinge",
    role: "Industrial Training",
    period: "2022 - 2023",
    url: "#",
    description: [
      "Completed comprehensive training in Python programming and its ecosystem of libraries",
      "Built computer vision projects including AI Mouse Control and Volume Controller using OpenCV and MediaPipe",
      "Developed a full-featured Grocery Store Application using Flask with SQLite database",
      "Explored Django framework and created web applications with authentication and CRUD operations",
    ],
    tech: ["Python", "Django", "Flask", "OpenCV", "Pandas", "NumPy", "Tkinter"],
  },
];

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="max-w-3xl mx-auto">
          <div
            className={`flex items-center gap-4 mb-12 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground whitespace-nowrap">
              <span className="text-primary font-mono text-lg mr-2">02.</span>
              Where I&apos;ve Worked
            </h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </div>

          <div
            className={`flex flex-col md:flex-row gap-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Tab List */}
            <div className="md:w-40 flex md:flex-col overflow-x-auto md:overflow-visible relative">
              {/* Active indicator */}
              <div
                className="absolute hidden md:block left-0 w-0.5 h-10 bg-primary transition-transform duration-300"
                style={{ transform: `translateY(${activeTab * 42}px)` }}
              />
              <div
                className="absolute md:hidden bottom-0 h-0.5 w-20 bg-primary transition-transform duration-300"
                style={{ transform: `translateX(${activeTab * 88}px)` }}
              />

              {experiences.map((exp, index) => (
                <button
                  key={exp.company}
                  onClick={() => setActiveTab(index)}
                  className={cn(
                    "px-4 py-2.5 text-sm font-mono text-left whitespace-nowrap transition-all duration-300",
                    "hover:bg-primary/5 hover:text-primary border-l-2 md:border-l-2 border-b md:border-b-0 border-transparent",
                    activeTab === index
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground"
                  )}
                >
                  {exp.shortName}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 min-h-[350px] md:pl-6">
              <h3 className="text-xl font-medium text-foreground mb-1">
                {experiences[activeTab].role}{" "}
                <a
                  href={experiences[activeTab].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  @ {experiences[activeTab].company}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </h3>
              <p className="text-sm font-mono text-muted-foreground mb-6">
                {experiences[activeTab].period}
              </p>

              <ul className="space-y-4">
                {experiences[activeTab].description.map((item, i) => (
                  <li key={i} className="flex gap-4 text-muted-foreground">
                    <span className="text-primary mt-1.5 flex-shrink-0 text-sm">▹</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-8">
                {experiences[activeTab].tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
