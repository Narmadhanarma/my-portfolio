import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layout, Server } from "lucide-react";

const highlights = [
  { icon: <Layout size={20} />, label: "Frontend", detail: "React.js, HTML, CSS, JavaScript", color: "text-primary", bg: "bg-primary/10" },
  { icon: <Server size={20} />, label: "Backend", detail: "Node.js, Express, Django, Flask, Python", color: "text-secondary", bg: "bg-secondary/10" },
  { icon: <Database size={20} />, label: "Databases", detail: "MongoDB, PostgreSQL, Oracle, SQLite", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { icon: <Code2 size={20} />, label: "Tools & More", detail: "Git, Grafana, IPFS, Blockchain, Solidity", color: "text-violet-400", bg: "bg-violet-400/10" },
];

const whyHireMe = [
  "5 internships across diverse companies & tech stacks",
  "Hands-on with Blockchain, MERN, Django, Flask & Grafana",
  "Proven in real-world, deadline-driven environments",
  "Strong communicator and fast, independent learner",
  "Bridges frontend, backend, and data — all in one",
];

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
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Motivated MCA student with a strong foundation in full-stack development and a growing knowledge of data science.
              Proficient in JavaScript, Python, Java, and MERN stack technologies, with hands-on experience through multiple
              internships and real-time projects.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Skilled in building web applications, dashboards, and scalable solutions — from Django-powered platforms to
              blockchain-based certificate systems. Eager to contribute to innovative projects and grow as a software developer.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-foreground mb-5">What I Work With</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 bg-background/50 border border-border/50 rounded-xl p-4 hover:border-primary/30 transition-colors"
                  >
                    <div className={`mt-0.5 p-2 ${item.bg} ${item.color} rounded-lg shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{item.label}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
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
            <div className="bg-card border border-border p-8 rounded-2xl shadow-xl relative overflow-hidden group h-full">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-[60px] group-hover:bg-primary/20 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-[50px]" />

              <h3 className="text-2xl font-bold text-foreground mb-2 relative z-10">Why Hire Me</h3>
              <p className="text-muted-foreground text-sm mb-6 italic relative z-10">
                "I don't just write code — I build complete, production-ready solutions."
              </p>

              <ul className="space-y-3.5 relative z-10">
                {whyHireMe.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-primary mt-1 shrink-0 text-lg leading-none">▹</span>
                    <span className="text-foreground text-sm leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border/50 relative z-10">
                <div className="flex gap-6">
                  <div>
                    <div className="text-2xl font-bold text-primary">5+</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Internships</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary">3</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cyan-400">5</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Awards</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
