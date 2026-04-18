import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Layers, Shield, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "OpenCertX – Blockchain Certificate System",
    subtitle: "Tamper-proof academic verification on the blockchain",
    icon: <Shield className="w-8 h-8" />,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    accentColor: "border-primary/40",
    glowColor: "bg-primary/10",
    description:
      "Developed a blockchain-based certificate verification system using cryptographic hashing, QR codes, and smart contracts to ensure secure and tamper-proof validation.",
    role: "Designed fullstack architecture, implemented smart contract logic, integrated wallet authentication (Metamask), and ensured seamless interaction between frontend, backend, and blockchain.",
    problem: "Certificate forgery is widespread; manual verification is slow, costly, and unreliable.",
    solution: "Built a decentralized verification platform using smart contracts and IPFS — certificates are issued on-chain, verifiable instantly via QR code or hash ID.",
    impact: "Makes certificate forgery cryptographically impossible. Verification takes seconds, not days.",
    tech: ["Blockchain", "Solidity", "Ethers.js", "MERN Stack", "IPFS", "QR Integration", "Metamask", "Smart Contracts"],
    featured: true,
  },
  {
    id: 2,
    title: "Educational Management System",
    subtitle: "Institutional form management with automated integrations",
    icon: <BookOpen className="w-8 h-8" />,
    iconColor: "text-secondary",
    iconBg: "bg-secondary/10",
    accentColor: "border-secondary/40",
    glowColor: "bg-secondary/10",
    description:
      "Built a web-based platform for managing institutional forms with automated email/WhatsApp integration and backup & restore functionality for secure data management.",
    role: "Designed backend architecture, implemented form builder, integrated Twilio API for notifications, and ensured data security using validation, CSRF protection, and session control.",
    problem: "Institutions struggled with manual form handling, data loss risks, and lack of automated communication with students.",
    solution: "Developed a Flask-based EMS with a dynamic form builder, automated email/WhatsApp alerts via Twilio, and a robust backup & restore mechanism.",
    impact: "Eliminated manual data entry overhead and ensured zero data loss through automated backup systems.",
    tech: ["Flask", "SQLAlchemy", "JavaScript", "Bootstrap", "Twilio API", "CSRF Protection"],
    featured: false,
  },
  {
    id: 3,
    title: "Instagram Clone",
    subtitle: "Full-featured social media web application",
    icon: <Layers className="w-8 h-8" />,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-400/10",
    accentColor: "border-violet-400/40",
    glowColor: "bg-violet-400/10",
    description:
      "Developed a social media web application with user authentication, post creation, and interaction features, replicating core Instagram functionalities.",
    role: "Implemented backend logic using Django, designed database models, built user authentication system, and ensured smooth data handling and UI integration.",
    problem: "Needed to replicate a complex social platform — user feeds, interactions, authentication — with a clean and maintainable architecture.",
    solution: "Built with Django and SQLite, featuring user registration/login, photo posts, likes, comments, and a follow system. Clean, modular MVC structure.",
    impact: "Demonstrated end-to-end full-stack capability — from database schema design to frontend integration.",
    tech: ["Django", "Python", "HTML", "CSS", "SQLite"],
    featured: false,
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`bg-card border ${project.accentColor} border rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300`}
    >
      {/* Card Header */}
      <div className="p-6 md:p-8">
        <div className="flex items-start gap-4 mb-4">
          <div className={`p-3 ${project.iconBg} ${project.iconColor} rounded-xl shrink-0`}>
            {project.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-1">
              {project.featured && (
                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
                  Featured
                </span>
              )}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight">{project.title}</h3>
            <p className="text-muted-foreground text-sm mt-1">{project.subtitle}</p>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-5">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-xs text-muted-foreground bg-background px-3 py-1 rounded-full border border-border/50">
              {t}
            </span>
          ))}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className={`flex items-center gap-2 text-sm font-medium ${project.iconColor} hover:opacity-80 transition-opacity`}
        >
          {expanded ? "Hide Details" : "View Case Study"}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className={`border-t border-border/50 ${project.glowColor} p-6 md:p-8 space-y-5`}>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-red-400 block mb-2">Problem</span>
                <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">Solution</span>
                <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-green-400 block mb-2">My Role</span>
                <p className="text-muted-foreground leading-relaxed">{project.role}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">Impact</span>
                <p className="text-foreground font-medium leading-relaxed">{project.impact}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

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
            <span className="text-primary">03.</span> Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mb-4" />
          <p className="text-muted-foreground text-lg max-w-2xl">
            Real-world projects built during internships and independent study. Click "View Case Study" for the full breakdown.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 max-w-4xl">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
