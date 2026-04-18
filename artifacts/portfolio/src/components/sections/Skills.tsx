import React from "react";
import { motion } from "framer-motion";
import { AnimatedSectionHeader } from "@/components/ui/AnimatedSectionHeader";

const categories = [
  {
    title: "Languages",
    color: "text-primary",
    borderColor: "border-primary/30",
    bgAccent: "bg-primary/5",
    skills: ["Python", "Java", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    color: "text-secondary",
    borderColor: "border-secondary/30",
    bgAccent: "bg-secondary/5",
    skills: ["React.js", "Node.js", "Express.js", "Django", "Flask", "SQLAlchemy"],
  },
  {
    title: "Databases",
    color: "text-cyan-400",
    borderColor: "border-cyan-400/30",
    bgAccent: "bg-cyan-400/5",
    skills: ["MongoDB", "PostgreSQL", "Oracle", "SQLite", "SQL & DB Design"],
  },
  {
    title: "Tools & Platforms",
    color: "text-violet-400",
    borderColor: "border-violet-400/30",
    bgAccent: "bg-violet-400/5",
    skills: ["Git", "GitHub", "Grafana", "VS Code", "Microsoft Excel", "IPFS", "Metamask"],
  },
  {
    title: "Blockchain & Web3",
    color: "text-amber-400",
    borderColor: "border-amber-400/30",
    bgAccent: "bg-amber-400/5",
    skills: ["Solidity", "Ethers.js", "Smart Contracts", "QR Integration", "Blockchain"],
  },
  {
    title: "Soft Skills",
    color: "text-green-400",
    borderColor: "border-green-400/30",
    bgAccent: "bg-green-400/5",
    skills: ["Problem Solving", "Analytical Thinking", "Team Collaboration", "Leadership", "Communication", "Adaptability", "Time Management"],
  },
];

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSectionHeader number="02." title="Skills & Arsenal" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`bg-card border ${category.borderColor} p-6 rounded-2xl flex flex-col hover:shadow-xl hover:shadow-black/20 transition-all duration-300 group`}
            >
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border/40">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className={`w-2.5 h-2.5 rounded-full ${category.color.replace("text-", "bg-")} shadow-[0_0_6px_currentColor]`}
                />
                <h3 className={`text-sm font-bold ${category.color} uppercase tracking-widest`}>
                  {category.title}
                </h3>
              </div>

              <motion.div
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    className="text-sm px-3 py-1.5 rounded-full border border-border/50 bg-background text-muted-foreground hover:text-foreground hover:border-current transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
