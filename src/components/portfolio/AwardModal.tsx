import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ZoomOut, Download, ChevronLeft, ChevronRight, Maximize2, ExternalLink } from "lucide-react";

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  detail: string;
  image?: string;
  category: "Achievement" | "Certification";
  url?: string;
  credentialId?: string;
}

interface AwardModalProps {
  isOpen: boolean;
  onClose: () => void;
  awards: AwardItem[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export function AwardModal({ isOpen, onClose, awards, currentIndex, onNavigate }: AwardModalProps) {
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const award = awards[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, currentIndex]);

  useEffect(() => {
    setIsLoading(true);
    setScale(1);
  }, [currentIndex]);

  const handlePrev = () => {
    if (currentIndex > 0) onNavigate(currentIndex - 1);
  };

  const handleNext = () => {
    if (currentIndex < awards.length - 1) onNavigate(currentIndex + 1);
  };

  if (!isOpen || !award) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative z-10 flex w-full flex-col overflow-hidden glass-panel border border-border bg-background/80 shadow-2xl md:flex-row ${
              isFullscreen ? "h-screen w-screen rounded-none" : "max-h-[90vh] max-w-5xl rounded-2xl"
            }`}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-50 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image Section */}
            <div className={`relative flex items-center justify-center overflow-hidden bg-black/90 ${isFullscreen ? "w-full" : "w-full md:w-[60%]"} min-h-[300px]`}>
              
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
              )}

              <motion.div 
                className="relative flex h-full w-full items-center justify-center p-8"
                animate={{ scale }}
                transition={{ type: "spring", damping: 25 }}
              >
                <img
                  src={award.image}
                  alt={award.title}
                  className={`max-h-full max-w-full object-contain transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}
                  onLoad={() => setIsLoading(false)}
                />
              </motion.div>

              {/* Image Controls */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/50 px-4 py-2 backdrop-blur-sm">
                <button onClick={() => setScale((s) => Math.max(0.5, s - 0.25))} className="p-1.5 text-white/80 hover:text-white" aria-label="Zoom out">
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button onClick={() => setScale((s) => Math.min(3, s + 0.25))} className="p-1.5 text-white/80 hover:text-white" aria-label="Zoom in">
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button onClick={() => setIsFullscreen(!isFullscreen)} className="p-1.5 text-white/80 hover:text-white" aria-label="Toggle fullscreen">
                  <Maximize2 className="h-4 w-4" />
                </button>
                <a href={award.image} download={`${award.title.replace(/\s+/g, "_")}.jpg`} className="p-1.5 text-white/80 hover:text-white" aria-label="Download certificate">
                  <Download className="h-4 w-4" />
                </a>
              </div>

              {/* Navigation Arrows */}
              {currentIndex > 0 && (
                <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-white/20">
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}
              {currentIndex < awards.length - 1 && (
                <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-white/20">
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>

            {/* Details Section */}
            {!isFullscreen && (
              <div className="flex w-full flex-col justify-between p-6 md:w-[40%] md:p-8">
                <div>
                  <div className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {award.category}
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl">{award.title}</h3>
                  <p className="mt-2 font-mono text-sm text-muted-foreground">{award.organization} • {award.date}</p>
                  
                  <div className="mt-6 h-px w-full bg-border" />
                  
                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-foreground">Description</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{award.detail}</p>
                    </div>
                    {award.credentialId && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground">Credential ID</h4>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">{award.credentialId}</p>
                      </div>
                    )}
                  </div>
                </div>

                {award.url && (
                  <div className="mt-8">
                    <a 
                      href={award.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group flex w-full items-center justify-center gap-2 rounded-full aurora-bg px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:shadow-[0_0_40px_-10px_var(--primary)]"
                    >
                      Verify Credential
                      <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
