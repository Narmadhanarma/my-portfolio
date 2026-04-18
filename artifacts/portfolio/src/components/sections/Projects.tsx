import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Blockchain Certificate Verification (Opercertx)",
    problem: "Fake certificates are rampant; manual verification is slow and unreliable.",
    solution: "Built a blockchain-based system using QR codes and Hash IDs to verify educational certificates instantly and tamper-proof.",
    impact: "Makes certificate forgery mathematically impossible.",
    tech: ["Blockchain", "QR Code Generation", "Hash Cryptography"],
    featured: true
  },
  {
    id: 2,
    title: "Instagram Clone",
    problem: "Needed to replicate complex social media features including post sharing, stories, and real-time interactions.",
    solution: "Built a fully functional MERN stack clone with authentication, photo upload, likes, comments, follow system.",
    period: "Mar 2024 – Futurik Technologies, Madurai",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    featured: false
  },
  {
    id: 3,
    title: "Educational Management System",
    problem: "Educational institutions lacked an integrated system for managing student data, attendance, and automated backups.",
    solution: "Developed a full-stack EMS with auto-backup capabilities ensuring zero data loss.",
    period: "2025 – Tarcin Robotics, Madurai",
    tech: ["MERN Stack", "MongoDB Automated Backups"],
    featured: false
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">03.</span> Case Studies
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Project Visual/Abstract Representation */}
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-background border border-border group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                  
                  {/* Abstract Code/Data Visual */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                    <FolderGit2 className="w-32 h-32 text-primary" />
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className={`w-full lg:w-1/2 ${index % 2 !== 0 ? "lg:text-right" : ""}`}>
                {project.featured && (
                  <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                )}
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <div className="bg-card border border-border p-6 rounded-xl mb-6 shadow-lg relative z-10 text-left">
                  <div className="mb-4">
                    <span className="text-secondary font-semibold text-sm uppercase tracking-wider block mb-1">Problem</span>
                    <p className="text-muted-foreground">{project.problem}</p>
                  </div>
                  <div className="mb-4">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider block mb-1">Solution</span>
                    <p className="text-muted-foreground">{project.solution}</p>
                  </div>
                  {project.impact && (
                    <div>
                      <span className="text-green-500 font-semibold text-sm uppercase tracking-wider block mb-1">Impact</span>
                      <p className="text-foreground font-medium">{project.impact}</p>
                    </div>
                  )}
                  {project.period && (
                    <div className="mt-4 pt-4 border-t border-border/50 text-sm text-muted-foreground">
                      {project.period}
                    </div>
                  )}
                </div>

                <div className={`flex flex-wrap gap-2 mb-8 ${index % 2 !== 0 ? "lg:justify-end" : ""}`}>
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-sm text-muted-foreground bg-background px-3 py-1 rounded-full border border-border/50">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
