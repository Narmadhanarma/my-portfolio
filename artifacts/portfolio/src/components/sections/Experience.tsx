
import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  Code2,
  BarChart2,
  Terminal,
  Database,
  Globe,
  GraduationCap,
} from "lucide-react";
import { AnimatedSectionHeader } from "@/components/ui/AnimatedSectionHeader";

const experiences = [
  {
    role: "Assistant Professor",
    company: "Fatima College (Autonomous)",
    location: "Madurai",
    period: "15 June 2026 – Present",
    duration: "Full-time",
    description: [
      "Teaching in the Department of B.Com (Computer Applications), delivering lectures and mentoring students in computer applications and related subjects.",
      "Blending industry experience in software development with academic instruction to provide students with practical, real-world insights.",
    ],
    tech: ["B.Com (Computer Applications)", "Academic Instruction", "Mentoring"],
    icon: <GraduationCap size={20} />,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/15",
    accent: "border-l-emerald-400",
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Bsetec",
    location: "Madurai",
    period: "Nov 24, 2025 – Apr 10, 2026",
    duration: "4.5 Months",
    description: [
      "Developed and deployed production-ready web applications using React, Node.js, Express.js, and MongoDB.",
      "Contributed to full-cycle development — from design and development through to deployment.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    icon: <Globe size={20} />,
    iconColor: "text-primary",
    iconBg: "bg-primary/15",
    accent: "border-l-primary",
  },
  {
    role: "Data Science Intern",
    company: "Tarcin Robotic LLP",
    location: "Madurai",
    period: "Jun 2025 – Sep 2025",
    duration: "3 Months",
    description: [
      "Designed and deployed interactive dashboards using Grafana for real-time data visualization.",
      "Transformed raw operational data into clear visual insights for stakeholders.",
    ],
    tech: ["Python", "Grafana", "Data Analytics"],
    icon: <BarChart2 size={20} />,
    iconColor: "text-secondary",
    iconBg: "bg-secondary/15",
    accent: "border-l-secondary",
  },
  {
    role: "Python Summer Intern",
    company: "Tarcin Robotics",
    location: "Madurai",
    period: "May 2, 2025 – Jun 2, 2025",
    duration: "1 Month",
    description: [
      "Collaborated on real-time Python projects within industry-level codebases.",
      "Gained hands-on exposure to professional workflows and deployment practices.",
    ],
    tech: ["Python"],
    icon: <Terminal size={20} />,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-400/15",
    accent: "border-l-cyan-400",
  },
  {
    role: "Django Intern",
    company: "Futurik Technologies",
    location: "Madurai",
    period: "Nov 28, 2023 – Mar 15, 2024",
    duration: "~4 Months",
    description: [
      "Developed web applications using Django, implementing backend logic, authentication, and database integration.",
      "Gained practical experience in MVC architecture and end-to-end Django application development.",
    ],
    tech: ["Django", "Python", "SQLite", "HTML", "CSS"],
    icon: <Code2 size={20} />,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-400/15",
    accent: "border-l-violet-400",
  },
  {
    role: "Python Intern",
    company: "WebGApp Solutions",
    location: "Madurai",
    period: "Jul 2023 – Sep 2023",
    duration: "3 Months",
    description: [
      "Learned Python fundamentals and applied them to manage and analyze structured data using Microsoft Excel.",
      "Improved data accuracy and organization through scripted automation.",
    ],
    tech: ["Python", "Microsoft Excel"],
    icon: <Database size={20} />,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/15",
    accent: "border-l-amber-400",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSectionHeader number="04." title="Experience" />

        <div className="relative max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex gap-6"
              >
                {/* Timeline icon */}
                <div className="hidden md:flex flex-col items-center shrink-0">
                  <div
                    className={`w-11 h-11 rounded-full ${exp.iconBg} ${exp.iconColor} border border-border/60 flex items-center justify-center shadow-lg z-10`}
                  >
                    {exp.icon}
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`flex-1 bg-card border border-border/60 border-l-2 ${exp.accent} rounded-2xl p-5 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-black/20`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-foreground leading-snug">
                        {exp.role}
                      </h3>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1 flex-wrap">
                        <Briefcase size={13} />
                        <span className="font-medium">{exp.company}</span>
                        <span className="text-border">·</span>
                        <MapPin size={12} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/80 px-2.5 py-1 rounded-full border border-border/40">
                        <Calendar size={10} />
                        {exp.period}
                      </div>

                      <span className="text-xs text-muted-foreground/60 pr-1">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-4">
                    {exp.description.map((desc, i) => (
                      <li
                        key={i}
                        className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                      >
                        <span className={`${exp.iconColor} mt-1.5 shrink-0 text-xs`}>
                          ▹
                        </span>
                        {desc}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/30">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono text-muted-foreground bg-background/60 px-2.5 py-0.5 rounded-full border border-border/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
