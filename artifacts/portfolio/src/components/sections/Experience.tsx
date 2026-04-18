import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "MERN Stack Development Intern",
    company: "Bsetec",
    location: "Madurai",
    period: "Nov 2025 – Apr 2026 (4.5 months)",
    description: [
      "Designed and deployed production-ready interactive websites using React, Node.js, Express.js, and MongoDB",
      "Contributed to end-to-end development from requirements to deployment"
    ]
  },
  {
    role: "Data Science Intern",
    company: "Tarcin Robotics LLP",
    location: "Madurai",
    period: "Jun–Sep 2025 (3 months)",
    description: [
      "Designed and deployed interactive analytics dashboards using Grafana",
      "Turned raw data into actionable visual insights for stakeholders"
    ]
  },
  {
    role: "Python Summer Intern",
    company: "Tarcin Robotics",
    location: "Madurai",
    period: "Summer 2025 (1 month)",
    description: [
      "Collaborated on real-time Python projects within industry-grade codebases",
      "Gained exposure to deployment workflows and professional tools"
    ]
  },
  {
    role: "Python Intern",
    company: "WebGApp Solutions",
    location: "Madurai",
    period: "Nov 2023 (1 month)",
    description: [
      "Managed and analyzed structured data using Microsoft Excel and Python"
    ]
  }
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

        <div className="relative border-l-2 border-primary/30 pl-8 ml-4 md:ml-0 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-background border-2 border-primary" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h3 className="text-xl font-bold text-foreground">
                  {exp.role} <span className="text-primary">@ {exp.company}</span>
                </h3>
                <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground bg-primary/5 px-3 py-1 rounded-full border border-primary/10 w-fit">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4 font-medium flex items-center gap-2">
                <Briefcase size={16} />
                {exp.location}
              </p>
              
              <ul className="space-y-2">
                {exp.description.map((desc, i) => (
                  <li key={i} className="text-muted-foreground flex items-start gap-3">
                    <span className="text-secondary mt-1.5">▹</span>
                    <span className="leading-relaxed">{desc}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
