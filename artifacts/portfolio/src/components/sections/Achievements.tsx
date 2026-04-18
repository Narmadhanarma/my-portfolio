import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Star, Palette, Users } from "lucide-react";

const achievements = [
  {
    icon: <Award className="w-7 h-7" />,
    title: "MS Coder Award",
    event: "Excellence in Coding & Technical Skills",
    issuer: "MCA Zeal Club, Fatima College (Autonomous)",
    color: "from-primary/20 to-cyan-500/5",
    iconColor: "text-primary",
    borderColor: "border-primary/30",
  },
  {
    icon: <Trophy className="w-7 h-7" />,
    title: "2nd Place",
    event: "Web Development Competition",
    issuer: "PSNA College of Engineering and Technology",
    color: "from-yellow-500/20 to-amber-500/5",
    iconColor: "text-yellow-400",
    borderColor: "border-yellow-400/30",
  },
  {
    icon: <Star className="w-7 h-7" />,
    title: "Campus Ambassador",
    event: "Brand Leadership & Industry Outreach",
    issuer: "Tarcin Robotics",
    color: "from-secondary/20 to-purple-500/5",
    iconColor: "text-secondary",
    borderColor: "border-secondary/30",
  },
  {
    icon: <Palette className="w-7 h-7" />,
    title: "Innovative Designer Recognition",
    event: "Outstanding Design Contribution",
    issuer: "WingFi Club, BCA Dept., Fatima College (Autonomous)",
    color: "from-pink-500/20 to-rose-500/5",
    iconColor: "text-pink-400",
    borderColor: "border-pink-400/30",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Decoration Committee Member",
    event: "Event Planning, Design & Execution",
    issuer: "Fatima College (Autonomous) — 2022–2023",
    color: "from-green-500/20 to-emerald-500/5",
    iconColor: "text-green-400",
    borderColor: "border-green-400/30",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">06.</span> Achievements
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`bg-gradient-to-br ${item.color} border ${item.borderColor} p-6 rounded-2xl flex items-start gap-4 group hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className={`shrink-0 p-3 bg-background rounded-xl border border-border/50 shadow-md ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground leading-tight">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.event}</p>
                <p className="text-xs text-muted-foreground/70 mt-2 leading-relaxed">{item.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
