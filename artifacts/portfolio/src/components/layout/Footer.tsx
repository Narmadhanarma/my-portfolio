import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">M. Narmadhadevi</h2>
            <p className="text-muted-foreground max-w-sm">
              Building Tomorrow's Web, Today — One Stack at a Time
            </p>
          </div>
          
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/narmadhadevi-m-0a6763287"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary transition-all hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:devimnarmadha@gmail.com"
              className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary transition-all hover:-translate-y-1"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com/Narmadhanarma/openXcert"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-secondary hover:border-secondary transition-all hover:-translate-y-1"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} M. Narmadhadevi. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center gap-2 hover:text-primary transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
