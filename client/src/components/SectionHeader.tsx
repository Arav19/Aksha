import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
}

export function SectionHeader({ title, subtitle, alignment = "left" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${alignment === "center" ? "text-center" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {subtitle && (
          <div className="flex items-center gap-2 mb-3 justify-start">
            <span className="w-8 h-[1px] bg-primary"></span>
            <span className="font-mono text-primary text-xs tracking-[0.2em] uppercase">
              {subtitle}
            </span>
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight text-foreground relative inline-block">
          {title}
          <span className="absolute -bottom-2 right-0 w-1/3 h-1 bg-primary/50" />
        </h2>
      </motion.div>
    </div>
  );
}
