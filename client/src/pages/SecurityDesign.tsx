import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Shield, Anchor, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Link } from "wouter";

export default function SecurityDesign() {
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
                title="Security Design" 
                subtitle="Critical Infrastructure" 
              />
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                We provide end-to-end security architecture for national infrastructure. From GIFT City's urban defense systems to strategic naval assets, our security design is built for resilience.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "GIFT City Security Review", desc: "Holistic threat assessment and security framework for India's premier financial hub." },
                  { title: "Kalpasar Dam Project", desc: "Critical infrastructure protection and surveillance architecture for large-scale maritime dams." },
                  { title: "INS Hansa Naval Base", desc: "Strategic facility security design and perimeter defense optimization." },
                  { title: "Infrastructure Hardening", desc: "Structural and electronic security integration for high-value national targets." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                    <Shield className="text-primary w-6 h-6 shrink-0" />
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
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Security Design Illustration" 
                className="w-full h-auto grayscale relative z-10 border border-white/10"
              />
              <div className="absolute bottom-0 left-0 bg-black/80 backdrop-blur-sm p-4 border-t border-r border-primary z-20">
                <p className="font-mono text-xs text-primary uppercase">Field of Operation: Infrastructure</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
