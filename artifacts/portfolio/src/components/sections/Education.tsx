import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Fatima College (Autonomous), Madurai",
    period: "2024–2026",
    status: "Ongoing"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Fatima College (Autonomous), Madurai",
    period: "2021–2024",
    status: "Completed"
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">05.</span> Education
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0 mt-1">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{edu.degree}</h3>
                  <p className="text-muted-foreground text-lg">{edu.institution}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-start md:items-end gap-2 md:ml-auto pl-16 md:pl-0">
                <span className="font-mono text-muted-foreground bg-background px-3 py-1 rounded-full border border-border/50 text-sm">
                  {edu.period}
                </span>
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                  edu.status === "Completed" ? "text-green-500 bg-green-500/10" : "text-secondary bg-secondary/10"
                }`}>
                  {edu.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
