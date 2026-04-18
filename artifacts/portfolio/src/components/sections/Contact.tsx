import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "devimnarmadha@gmail.com",
    href: "mailto:devimnarmadha@gmail.com",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "narmadhadevi-m",
    href: "https://www.linkedin.com/in/narmadhadevi-m-0a6763287",
    external: true,
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "Narmadhanarma",
    href: "https://github.com/Narmadhanarma/openXcert",
    external: true,
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "Madurai, Tamil Nadu, India",
    href: null,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px] translate-x-40" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="text-primary font-mono text-sm uppercase tracking-widest mb-4">07. What's Next?</p>
          <h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm currently open to new opportunities. Whether you have a project, a question, or just want to connect — my inbox is always open.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-14 rounded-full text-base"
            onClick={() => (window.location.href = "mailto:devimnarmadha@gmail.com")}
          >
            <Mail className="mr-2 h-5 w-5" />
            Say Hello
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary font-semibold px-8 h-14 rounded-full text-base"
            onClick={() =>
              window.open("https://www.linkedin.com/in/narmadhadevi-m-0a6763287", "_blank")
            }
          >
            <Linkedin className="mr-2 h-5 w-5 text-[#0077b5]" />
            Connect on LinkedIn
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-secondary/10 hover:border-secondary font-semibold px-8 h-14 rounded-full text-base"
            onClick={() =>
              window.open("https://github.com/Narmadhanarma/openXcert", "_blank")
            }
          >
            <Github className="mr-2 h-5 w-5" />
            View GitHub
          </Button>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-border/40 pt-12"
        >
          {contactInfo.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex flex-col items-center gap-3 bg-card border border-border/50 rounded-2xl p-5 hover:border-primary/30 transition-colors"
            >
              <div className="p-3 bg-primary/10 text-primary rounded-full border border-primary/20">
                {item.icon}
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider mb-1">{item.label}</h4>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-muted-foreground text-xs hover:text-primary transition-colors break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground text-xs">{item.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
