import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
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
    color: "border-primary",
    dot: "bg-primary",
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
    color: "border-secondary",
    dot: "bg-secondary",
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
    color: "border-cyan-400",
    dot: "bg-cyan-400",
  },
  {
    role: "Django Intern",
    company: "Futurik Technologies",
    location: "Madurai",
    period: "Nov 28, 2023 – Mar 15, 2024",
    duration: "~4 Months",
    description: [
      "Developed web applications using Django, implementing backend logic, authentication, and database integration.",
      "Gained practical experience in MVC architecture and building end-to-end Django applications.",
    ],
    tech: ["Django", "Python", "SQLite", "HTML", "CSS"],
    color: "border-violet-400",
    dot: "bg-violet-400",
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
    color: "border-amber-400",
    dot: "bg-amber-400",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">04.</span> Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="relative border-l-2 border-border/40 pl-8 ml-2 md:ml-0 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-background border-2 ${exp.color}`} />

              <div className={`bg-card border-l-2 ${exp.color} border border-border/50 rounded-2xl p-6 hover:border-border transition-colors`}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <Briefcase size={14} />
                      <span className="font-medium text-sm">{exp.company}</span>
                      <span className="text-border">·</span>
                      <MapPin size={12} />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background px-3 py-1 rounded-full border border-border/50">
                      <Calendar size={11} />
                      {exp.period}
                    </div>
                    <span className="text-xs text-muted-foreground/70 px-1">{exp.duration}</span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed">
                      <span className="text-primary mt-1.5 shrink-0">▹</span>
                      {desc}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {exp.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-muted-foreground bg-background px-2.5 py-1 rounded-full border border-border/50">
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
