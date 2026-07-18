import React from "react";
import { motion } from "motion/react";
import { Eye, Award as AwardIcon } from "lucide-react";
import type { AwardItem } from "./AwardModal";

interface AchievementCardProps {
  award: AwardItem;
  index: number;
  onView: () => void;
}

export function AchievementCard({ award, index, onView }: AchievementCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white/5 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-[0_8px_40px_rgb(0,0,0,0.12)] hover:shadow-primary/20 md:flex-row h-full"
    >
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent blur-xl" />
      </div>

      {/* Shimmer effect */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full pointer-events-none" />

      {/* Large Image Section */}
      <div className="relative h-64 w-full overflow-hidden md:h-auto md:w-2/5 shrink-0">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img 
          src={award.image} 
          alt={award.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 z-20">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-primary/50 bg-primary/20 text-primary backdrop-blur-md shadow-[0_0_15px_var(--primary)]">
            <AwardIcon className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-6 md:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {award.category}
          </div>
          
          <h3 className="mt-4 font-serif text-2xl md:text-3xl text-foreground transition-colors group-hover:text-primary leading-tight">
            {award.title}
          </h3>
          
          <p className="mt-2 font-mono text-sm text-primary/80">
            {award.organization}
          </p>
          
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {award.detail}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{award.date}</span>
          <button
            onClick={onView}
            className="group/btn relative overflow-hidden rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_var(--primary)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
