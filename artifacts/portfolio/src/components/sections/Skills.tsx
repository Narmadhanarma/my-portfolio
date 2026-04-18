import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const categories = [
  {
    title: "Technical",
    skills: ["Python (pandas, NumPy, Matplotlib)", "Java", "React.js", "Node.js", "Express.js", "JavaScript", "HTML5", "CSS3", "SQL & Database Design", "Full-Stack Development", "Git & Version Control", "Logo & UI Design", "Grafana Dashboards"]
  },
  {
    title: "Tools & Technologies",
    skills: ["VS Code", "MongoDB", "MySQL", "Git", "GitHub", "Grafana", "Microsoft Excel"]
  },
  {
    title: "Soft Skills",
    skills: ["Problem Solving", "Analytical Thinking", "Team Collaboration", "Leadership", "Effective Communication", "Adaptability", "Time Management"]
  }
];

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">02.</span> Skills & Arsenal
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-8 rounded-2xl flex flex-col h-full hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-foreground pb-4 border-b border-border/50">
                {category.title}
              </h3>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2 mt-auto"
              >
                {category.skills.map((skill) => (
                  <motion.div key={skill} variants={itemVariants}>
                    <Badge variant="outline" className="bg-background hover:bg-primary/10 hover:text-primary transition-colors border-border/60 py-1.5 px-3">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
