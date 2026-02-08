"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const featuredProjects = [
  {
    title: "MERN Food Ordering Platform",
    description:
      "A comprehensive food ordering application featuring user authentication, real-time order tracking, cart management, and Stripe payment integration. Built with a focus on performance and user experience, including admin dashboard for restaurant management.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Socket.IO"],
    github: "https://github.com/nutter-toolbox",
    live: "#",
    image: "/projects/food-app.jpg",
  },
  {
    title: "Optics E-Commerce Store",
    description:
      "A modern e-commerce platform for an optical retail business featuring product catalog with filters, user accounts, shopping cart, wishlist, and secure checkout. Optimized for SEO and performance with Next.js SSR and ISR.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Stripe"],
    github: "https://github.com/nutter-toolbox",
    live: "#",
    image: "/projects/optics.jpg",
  },
  {
    title: "Enterprise POS System",
    description:
      "A robust Point of Sale system designed for retail businesses with inventory management, sales analytics, receipt generation, employee management, and real-time reporting. Features offline capability and multi-store support.",
    tech: ["React", "Node.js", "MySQL", "Express", "Socket.IO", "Redis"],
    github: "https://github.com/nutter-toolbox",
    live: "#",
    image: "/projects/pos.jpg",
  },
];

const otherProjects = [
  {
    title: "AI Mouse Control",
    description: "Control your computer mouse using hand gestures detected through computer vision and deep learning.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/nutter-toolbox",
  },
  {
    title: "Gesture Volume Controller",
    description: "Adjust system volume with intuitive finger gestures using real-time hand tracking technology.",
    tech: ["Python", "OpenCV", "PyAutoGUI"],
    github: "https://github.com/nutter-toolbox",
  },
  {
    title: "Expo Mobile App",
    description: "Cross-platform mobile application built with Expo showcasing modern React Native development patterns.",
    tech: ["React Native", "Expo", "TypeScript"],
    github: "https://github.com/nutter-toolbox",
  },
  {
    title: "Instagram Analytics",
    description: "Analyze followers, engagement metrics, and post performance with detailed visual insights.",
    tech: ["Python", "Instagram API", "Pandas"],
    github: "https://github.com/nutter-toolbox",
  },
  {
    title: "WhatsApp Automation",
    description: "Automate WhatsApp messaging and scheduled tasks using Python scripting.",
    tech: ["Python", "PyWhatKit", "Selenium"],
    github: "https://github.com/nutter-toolbox",
  },
  {
    title: "Grocery Store Manager",
    description: "Full-featured grocery store management application with inventory tracking and sales reporting.",
    tech: ["Python", "Flask", "SQLite"],
    github: "https://github.com/nutter-toolbox",
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-24">
        <div
          className={`flex items-center gap-4 mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground whitespace-nowrap">
            <span className="text-primary font-mono text-lg mr-2">03.</span>
            Some Things I&apos;ve Built
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-32">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`relative grid lg:grid-cols-12 gap-4 items-center transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Project Image - Background */}
              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? "lg:col-start-6" : "lg:col-start-1"
                } lg:row-start-1 relative group`}
              >
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative rounded-lg overflow-hidden"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 relative">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  </div>
                </a>
              </div>

              {/* Project Content */}
              <div
                className={`lg:col-span-6 lg:row-start-1 ${
                  index % 2 === 1 ? "lg:col-start-1 lg:text-left" : "lg:col-start-7 lg:text-right"
                } relative z-10`}
              >
                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-5 hover:text-primary transition-colors">
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <div className="bg-card p-6 rounded-lg shadow-xl mb-5 text-left">
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
                <ul
                  className={`flex flex-wrap gap-3 text-sm font-mono text-muted-foreground mb-5 ${
                    index % 2 === 1 ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  {project.tech.map((tech) => (
                    <li key={tech} className="hover:text-primary transition-colors">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className={`flex gap-4 ${index % 2 === 1 ? "lg:justify-start" : "lg:justify-end"}`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="mt-32">
          <h3
            className={`text-2xl font-bold text-foreground text-center mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Other Noteworthy Projects
          </h3>
          <p
            className={`text-center mb-12 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="https://github.com/nutter-toolbox"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-mono text-sm hover:underline underline-offset-4"
            >
              view the archive
            </a>
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project, index) => (
              <div
                key={project.title}
                className={`group relative bg-card rounded-lg p-6 hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + index * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-8">
                  <Folder className="h-10 w-10 text-primary" />
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-3">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-muted-foreground mt-auto">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
