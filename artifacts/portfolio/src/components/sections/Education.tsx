import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Fatima College (Autonomous), Madurai",
    period: "2024 – 2026",
    status: "Ongoing",
    icon: <GraduationCap size={22} />,
    iconColor: "text-secondary",
    iconBg: "bg-secondary/15",
    statusColor: "text-secondary bg-secondary/10 border-secondary/30",
    accentGlow: "shadow-secondary/10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Fatima College (Autonomous), Madurai",
    period: "2021 – 2024",
    status: "Completed",
    icon: <BookOpen size={22} />,
    iconColor: "text-green-400",
    iconBg: "bg-green-400/15",
    statusColor: "text-green-400 bg-green-400/10 border-green-400/30",
    accentGlow: "shadow-green-500/10",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 relative bg-card/20">
      <div className="container mx-auto px-6 md:px-12">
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
          <div className="section-title-bar" />
        </motion.div>

        <div className="flex flex-col gap-5 max-w-3xl">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-card border border-border/60 rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:border-border transition-all duration-300 hover:shadow-xl ${edu.accentGlow}`}
            >
              <div className={`shrink-0 p-4 ${edu.iconBg} ${edu.iconColor} rounded-2xl border border-border/40 shadow-md`}>
                {edu.icon}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-foreground mb-1 leading-snug">{edu.degree}</h3>
                <p className="text-muted-foreground text-sm">{edu.institution}</p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                <span className="font-mono text-muted-foreground bg-background/80 px-3 py-1.5 rounded-full border border-border/40 text-xs">
                  {edu.period}
                </span>
                <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${edu.statusColor}`}>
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
