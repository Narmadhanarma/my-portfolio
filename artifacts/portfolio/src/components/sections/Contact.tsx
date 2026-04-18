import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-primary">07.</span> What's Next?
          </h2>
          <h3 className="text-4xl md:text-6xl font-extrabold text-foreground mb-8">
            Get In Touch
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Ready to build something great together? Whether you have a question, a project idea, or just want to say hi, I'm currently open for new opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center justify-center gap-8"
        >
          <div className="flex flex-wrap justify-center gap-6">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-14 rounded-full text-lg"
              onClick={() => window.location.href = "mailto:devimnarmadha@gmail.com"}
            >
              <Mail className="mr-2 h-5 w-5" />
              Say Hello
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary font-semibold px-8 h-14 rounded-full text-lg"
              onClick={() => window.open("https://www.linkedin.com/in/narmadhadevi-m-0a6763287", "_blank")}
            >
              <Linkedin className="mr-2 h-5 w-5 text-[#0077b5]" />
              Connect on LinkedIn
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-3xl border-t border-border pt-12">
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 bg-card border border-border rounded-full text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Location</h4>
                <p className="text-muted-foreground text-sm">Madurai-18, Tamil Nadu, India</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 bg-card border border-border rounded-full text-primary">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Phone</h4>
                <p className="text-muted-foreground text-sm">+91 8438059948</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-3 bg-card border border-border rounded-full text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Email</h4>
                <p className="text-muted-foreground text-sm">devimnarmadha@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
