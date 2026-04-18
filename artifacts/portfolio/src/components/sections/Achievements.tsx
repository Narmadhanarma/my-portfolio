import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Star } from "lucide-react";

const achievements = [
  {
    icon: <Trophy className="w-8 h-8" />,
    title: "2nd Place",
    event: "Web Development Competition",
    location: "PSNA College of Engineering and Technology",
    color: "from-yellow-500/20 to-amber-500/5",
    iconColor: "text-yellow-500"
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: `"MS Coder Award"`,
    event: "Excellence in Coding & Technical Skills",
    location: "MCA Zeal Club, Fatima College",
    color: "from-primary/20 to-cyan-500/5",
    iconColor: "text-primary"
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: "Campus Ambassador",
    event: "Leadership & Representation",
    location: "Tarcin Robotics",
    color: "from-secondary/20 to-purple-500/5",
    iconColor: "text-secondary"
  }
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
          className="mb-16 text-center flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">06.</span> Achievements
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${item.color} border border-border p-8 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group`}
            >
              <div className={`mb-6 p-4 bg-background rounded-full border border-border/50 shadow-lg ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-medium mb-1">{item.event}</p>
              <p className="text-sm text-muted-foreground/80 mt-auto pt-4">{item.location}</p>
              
              {/* Shine effect */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
