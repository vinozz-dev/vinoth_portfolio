import React from "react";
import { motion } from "motion/react";
import { Eye } from "lucide-react";
import type { AwardItem } from "./AwardModal";

interface CertificateCardProps {
  award: AwardItem;
  index: number;
}

export function CertificateCard({ award, index }: CertificateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-white/5 p-3 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-white/10"
    >
      {/* View Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Eye className="h-4 w-4" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center min-w-0">
        <h4 className="truncate font-serif text-base text-foreground transition-colors group-hover:text-primary">
          {award.title}
        </h4>
        <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
          <span className="truncate">{award.organization}</span>
          <span className="ml-2 shrink-0 font-mono text-[10px] uppercase">{award.date}</span>
        </div>
      </div>
      
      {/* Clickable Overlay */}
      <a 
        href={award.url || "#"}
        target={award.url && award.url !== "#" ? "_blank" : "_self"}
        rel="noopener noreferrer"
        className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50"
        aria-label={`View ${award.title} certificate`}
      />
    </motion.div>
  );
}
