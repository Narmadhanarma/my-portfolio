import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layout } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative bg-card/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">01.</span> About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I'm not your average developer waiting to graduate — I've been shipping real code since my BCA days. From building an Instagram-like platform to deploying blockchain-powered certificate verification systems, I dive into complexity and come out with clean, working software.
            </p>
            <p>
              I move fluidly between frontend aesthetics and backend logic, and when data needs to tell a story, I make it speak. Based in Madurai with a global mindset, I'm constantly exploring new technologies and pushing the boundaries of what I can build.
            </p>
            <div className="pt-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">What I Do</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-primary/10 text-primary rounded-md">
                    <Layout size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Frontend</h4>
                    <p className="text-sm">React, UI/UX, Responsive Design</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-secondary/10 text-secondary rounded-md">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Backend</h4>
                    <p className="text-sm">Node.js, Express, Python</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-accent text-accent-foreground rounded-md">
                    <Database size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Data & DB</h4>
                    <p className="text-sm">MongoDB, SQL, Pandas, Grafana</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="bg-card border border-border p-8 rounded-2xl shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-colors duration-500" />
              
              <h3 className="text-2xl font-bold text-foreground mb-6">Why Hire Me</h3>
              <div className="space-y-4">
                <p className="text-muted-foreground italic">
                  "I bring rare full-stack fluency — from designing clean UIs to architecting Node.js backends and analyzing data with Python."
                </p>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-foreground">4 Internships across 3 companies</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span className="text-foreground">Proven in real-world environments</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-foreground">Fast learner, faster shipper</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span className="text-foreground">Always bringing something extra</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
