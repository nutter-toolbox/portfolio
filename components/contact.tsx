"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="max-w-2xl mx-auto text-center">
          <p
            className={`text-primary font-mono text-sm mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            05. What&apos;s Next?
          </p>

          <h2
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Get In Touch
          </h2>

          <p
            className={`text-muted-foreground text-lg leading-relaxed mb-12 max-w-lg mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            I&apos;m currently looking for new opportunities and my inbox is always open. 
            Whether you have a question, want to collaborate on a project, or just want 
            to say hi, I&apos;ll try my best to get back to you!
          </p>

          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button asChild size="lg" className="px-10 py-6 text-base group">
              <a href= "mailto:parulp8800@gmail.com" >
                <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Say Hello
              </a>
            </Button>
          </div>

          <p
            className={`text-muted-foreground/60 text-sm mt-16 font-mono italic transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            &quot;The best way to predict the future is to invent it.&quot;
            <br />
            <span className="text-primary/60">— Alan Kay</span>
          </p>
        </div>
      </div>
    </section>
  );
}
