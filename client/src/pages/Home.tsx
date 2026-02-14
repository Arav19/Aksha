import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Shield, Anchor, Cpu, ArrowRight, CheckCircle2, Factory, Crosshair } from "lucide-react";
import { z } from "zod";

import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Navigation } from "@/components/Navigation";
import { SectionHeader } from "@/components/SectionHeader";
import { VerticalCard } from "@/components/VerticalCard";

export default function Home() {
  const createInquiry = useCreateInquiry();
  
  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertInquiry) => {
    createInquiry.mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="absolute inset-0 bg-grid-pattern opacity-20 z-10" />
          
          {/* Drone/Tech Image */}
          {/* landing page hero scenic mountain landscape */}
          <img
            src="https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=2070&auto=format&fit=crop"
            alt="Drone Technology"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <div className="container relative z-20 px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-primary/30 bg-primary/10 rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-xs text-primary uppercase tracking-widest">
                  Innovating for India
                </span>
              </div>
              
              <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold uppercase leading-tight mb-6 tracking-tight">
                Strategic <span className="text-outline-white text-transparent stroke-white">Design</span><br />
                <span className="text-primary">Innovation</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                Pioneering Technology R&D and Critical Infrastructure Security.
                Moving the nation from a maker of parts to a designer of ideas.
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-white font-mono uppercase tracking-widest px-8 py-6 rounded-none w-full md:w-auto"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Initiate Project
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/20 hover:bg-white/5 text-white font-mono uppercase tracking-widest px-8 py-6 rounded-none w-full md:w-auto"
                  onClick={() => document.getElementById('verticals')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Capabilities
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* ABOUT / MISSION SECTION */}
      <section id="about" className="py-24 bg-background relative border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                title="Mission Critical" 
                subtitle="Who We Are" 
              />
              <div className="prose prose-invert max-w-none">
                <p className="text-xl md:text-2xl font-light leading-relaxed mb-6">
                  We are an Indian strategic design firm with a singular mission: <span className="text-white font-medium">to bring design to the heart of Indian innovation.</span>
                </p>
                <p className="text-muted-foreground mb-6">
                  While the Indian manufacturing economy grows, true industrial independence requires moving beyond assembly. We empower the nation to transition from a maker of parts to a designer of ideas.
                </p>
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-4 p-4 border border-white/5 bg-white/[0.02]">
                    <Factory className="text-primary w-6 h-6" />
                    <div>
                      <h4 className="font-display font-bold uppercase text-sm">Design Studio</h4>
                      <p className="text-xs font-mono text-muted-foreground">Based in Goa with State-of-the-Art Equipment</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 border border-white/5 bg-white/[0.02]">
                    <Cpu className="text-primary w-6 h-6" />
                    <div>
                      <h4 className="font-display font-bold uppercase text-sm">ASTRID Methodology</h4>
                      <p className="text-xs font-mono text-muted-foreground">Patented Strategic Thinking & Research Process</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 border border-primary/20 z-0 translate-x-4 translate-y-4" />
              {/* underwater submarine texture */}
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                alt="Underwater Research" 
                className="w-full h-auto grayscale relative z-10 border border-white/10"
              />
              <div className="absolute bottom-0 left-0 bg-black/80 backdrop-blur-sm p-4 border-t border-r border-primary z-20">
                <p className="font-mono text-xs text-primary uppercase">Figure 1.1: Defense R&D</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERTICALS SECTION */}
      <section id="verticals" className="py-24 bg-secondary/20 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <SectionHeader 
            title="Strategic Verticals" 
            subtitle="Areas of Expertise"
            alignment="center"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
            <VerticalCard 
              title="Technology R&D"
              description="Designing unique defense products for high-security bespoke situations, specializing in the underwater space and autonomous systems."
              icon={<Crosshair className="w-6 h-6" />}
              // drone or underwater vehicle
              image="https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2070&auto=format&fit=crop"
              href="/tech-rd"
              features={[
                "Unmanned Underwater Vehicles (UUVs)",
                "Advanced Drone Systems",
                "Bespoke Defense Product Design",
                "Prototype Development"
              ]}
              delay={0.2}
            />

            <VerticalCard 
              title="Security Design"
              description="Comprehensive security reviews and infrastructure design for critical national assets and large-scale projects."
              icon={<Shield className="w-6 h-6" />}
              // modern architecture infrastructure
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
              href="/security-design"
              features={[
                "Critical Infrastructure Security",
                "GIFT City Gujarat Security Review",
                "Kalpasar Dam Project",
                "INS Hansa Naval Base"
              ]}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section id="methodology" className="py-24 bg-background border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="font-mono text-primary text-xs tracking-[0.2em] uppercase block mb-4">
                Proprietary Process
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight">
                The <span className="text-primary">ASTRID</span> Methodology
              </h2>
              <p className="mt-6 text-muted-foreground font-light text-lg">
                Aksha Strategic Thinking & Research in Design
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: "01", title: "Analyze", desc: "Threat modeling & operational requirements" },
                { step: "02", title: "Strategize", desc: "Tactical design & feasibility studies" },
                { step: "03", title: "Innovate", desc: "Material science & form development" },
                { step: "04", title: "Deploy", desc: "Prototyping & field testing integration" },
              ].map((item, idx) => (
                <motion.div 
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative group"
                >
                  <div className="border border-white/10 p-6 h-full hover:bg-white/[0.02] transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-20 font-display text-4xl font-bold text-white group-hover:text-primary transition-colors">
                      {item.step}
                    </div>
                    <div className="mt-8">
                      <h3 className="font-display font-bold uppercase text-lg mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-secondary/30 relative overflow-hidden">
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 bg-grid-pattern-small opacity-10" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeader 
                title="Initiate Contact" 
                subtitle="Secure Comms" 
              />
              <p className="text-muted-foreground mb-8 max-w-md">
                Ready to transform your strategic vision into reality? Reach out to our Goa design studio to discuss your R&D or security infrastructure needs.
              </p>
              
              <div className="space-y-6 font-mono text-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-primary">
                    <Anchor className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase text-xs">HQ Location</p>
                    <p>Goa, India</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-primary">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase text-xs">Verification</p>
                    <p>ISO 9001:2015 Certified</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background border border-white/10 p-8 shadow-2xl relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter full name" {...field} className="rounded-none bg-secondary/50 border-white/10 focus:border-primary/50 font-mono text-sm" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter email address" {...field} className="rounded-none bg-secondary/50 border-white/10 focus:border-primary/50 font-mono text-sm" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Organization / Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter organization name" {...field} className="rounded-none bg-secondary/50 border-white/10 focus:border-primary/50 font-mono text-sm" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Project Brief</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe your project requirements..." {...field} className="rounded-none bg-secondary/50 border-white/10 focus:border-primary/50 font-mono text-sm min-h-[120px]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-none h-12 font-mono uppercase tracking-widest text-xs"
                    disabled={createInquiry.isPending}
                  >
                    {createInquiry.isPending ? "Transmitting..." : "Transmit Inquiry"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-black border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Shield className="w-6 h-6 text-white" />
            <span className="font-display font-bold text-xl tracking-wider">AKSHA</span>
          </div>
          <p className="text-muted-foreground text-sm font-mono mb-8">
            &copy; {new Date().getFullYear()} Aksha Integrated Design. All Rights Reserved.
          </p>
          <div className="flex justify-center gap-8 text-xs font-mono text-muted-foreground uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Security Clearance</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
