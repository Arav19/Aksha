import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Shield, Crosshair, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Link } from "wouter";

export default function TechRD() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Navigation />
      
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <Link href="/">
            <Button variant="ghost" className="mb-8 hover:text-primary transition-colors gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Base
            </Button>
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeader 
                title="Technology R&D" 
                subtitle="Design Innovation" 
              />
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Aksha Integrated Design specializes in the research, development, and engineering of advanced defense systems, with a particular focus on autonomous maritime technology and bespoke hardware solutions.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Unmanned Underwater Vehicles (UUVs)", desc: "Autonomous platforms for deep-sea reconnaissance and tactical deployment." },
                  { title: "Advanced Drone Systems", desc: "Next-generation aerial vehicles with integrated AI for complex environment navigation." },
                  { title: "Bespoke Defense Products", desc: "Tailored engineering for specific high-security operational requirements." },
                  { title: "Underwater Sensors", desc: "Proprietary acoustic and optical sensing technology for maritime domain awareness." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                    <Crosshair className="text-primary w-6 h-6 shrink-0" />
                    <div>
                      <h4 className="font-display font-bold uppercase text-sm mb-1">{item.title}</h4>
                      <p className="text-xs font-mono text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-primary/20 z-0 translate-x-4 translate-y-4" />
              <img 
                src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2070&auto=format&fit=crop" 
                alt="Tech R&D Illustration" 
                className="w-full h-auto grayscale relative z-10 border border-white/10"
              />
              <div className="absolute bottom-0 left-0 bg-black/80 backdrop-blur-sm p-4 border-t border-r border-primary z-20">
                <p className="font-mono text-xs text-primary uppercase">Classification: Advanced R&D</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
