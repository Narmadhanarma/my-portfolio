import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Code2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAME = "Narmadhadevi M";

function LetterByLetter({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.45,
            delay: delay + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", transformOrigin: "bottom" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[150px]"
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Side */}
          <div className="flex flex-col space-y-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary w-fit text-sm font-medium"
            >
              <Terminal size={14} />
              <span className="font-mono">Software Developer</span>
              <Sparkles size={12} className="text-cyan-300 animate-pulse" />
            </motion.div>

            {/* Hi, I'm */}
            <div className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-foreground/80 text-3xl md:text-4xl font-semibold mb-1"
              >
                Hi, I'm
              </motion.div>

              {/* Animated name */}
              <div className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-300 to-secondary">
                <LetterByLetter text={NAME} delay={0.35} />
              </div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="text-xl md:text-2xl text-muted-foreground font-light max-w-lg border-l-2 border-primary pl-4"
            >
              Building scalable web solutions — one stack at a time.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="text-muted-foreground leading-relaxed max-w-xl"
            >
              MCA graduate & Assistant Professor at Fatima College — full-stack expertise across MERN, Python, Django, and data science. 5 internships. Real products.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/85 text-primary-foreground font-semibold px-8 h-14 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50 font-medium px-8 h-14 group transition-all duration-300"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Contact Me
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end relative"
          >
            <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px]">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full border border-dashed border-primary/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 rounded-full border border-dashed border-secondary/15"
              />

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-2xl" />

              <img
                src="/avatar.png"
                alt="Narmadhadevi M"
                className="w-full h-full object-cover object-center rounded-full border-4 border-card shadow-2xl relative z-10 drop-shadow-[0_0_40px_rgba(0,210,255,0.15)]"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?name=Narmadhadevi+M&background=020617&color=06b6d4&size=400&font-size=0.33";
                }}
              />

              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.0, type: "spring", stiffness: 200 }}
                className="absolute -top-4 -right-2 bg-card border border-border p-3 rounded-xl shadow-xl z-20 flex items-center gap-2"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                <span className="text-xs font-mono text-muted-foreground">Asst. Professor</span>
              </motion.div>

              {/* Internship count */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 180 }}
                className="absolute -bottom-6 -left-4 bg-card border border-border p-4 rounded-xl shadow-xl z-20"
              >
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Internships</div>
              </motion.div>

              {/* Projects count */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.35, type: "spring", stiffness: 180 }}
                className="absolute top-1/2 -right-10 bg-card border border-border p-3 rounded-xl shadow-xl z-20"
              >
                <Code2 className="w-5 h-5 text-secondary" />
                <div className="text-xs text-muted-foreground mt-1 font-mono">3 Projects</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
