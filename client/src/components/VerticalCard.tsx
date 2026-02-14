import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface VerticalCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  image: string;
  href: string;
  delay?: number;
}

export function VerticalCard({ title, description, features, icon, image, href, delay = 0 }: VerticalCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="group relative h-full bg-secondary/30 border border-white/5 overflow-hidden hover:border-primary/50 transition-colors duration-500 cursor-pointer"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/40 z-10" />
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
          />
        </div>

        <div className="relative z-20 p-8 h-full flex flex-col">
          {/* Icon Header */}
          <div className="mb-6 w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            {icon}
          </div>

          <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-wide group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="text-muted-foreground mb-8 leading-relaxed font-sans">
            {description}
          </p>

          <ul className="space-y-3 mb-8 flex-grow">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 font-mono text-sm text-foreground/80">
                <span className="mt-1.5 w-1 h-1 bg-primary" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between text-sm font-mono uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
            <span>Explore Capabilities</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
        
        {/* Corner Accents */}
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/0 group-hover:border-primary/100 transition-all duration-500 z-30" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/0 group-hover:border-primary/100 transition-all duration-500 z-30" />
      </motion.div>
    </Link>
  );
}
