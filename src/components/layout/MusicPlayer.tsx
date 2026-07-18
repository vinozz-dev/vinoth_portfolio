import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Volume1, Music } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import bgMusic from "../../assets/bgmusic.mp3";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio-playing");
      return saved !== null ? saved === "true" : true; // Default to true
    }
    return true;
  });
  const [volume, setVolume] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio-volume");
      return saved !== null ? parseFloat(saved) : 0.2;
    }
    return 0.2;
  });
  const [isHovered, setIsHovered] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    
    // Attempt auto-play on mount
    const tryPlay = async () => {
      if (isPlaying && audioRef.current) {
        try {
          await audioRef.current.play();
          localStorage.setItem("portfolio-playing", "true");
        } catch (err) {
          console.log("Audio autoplay blocked by browser");
          setIsPlaying(false);
          localStorage.setItem("portfolio-playing", "false");
        }
      }
    };
    
    tryPlay();

    const handleStartMusic = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          localStorage.setItem("portfolio-playing", "true");
        }).catch(() => setIsPlaying(false));
      }
    };

    window.addEventListener("start-bg-music", handleStartMusic);
    
    return () => {
      window.removeEventListener("start-bg-music", handleStartMusic);
    };
  }, [isPlaying, volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      localStorage.setItem("portfolio-playing", "false");
    } else {
      audioRef.current.play();
      localStorage.setItem("portfolio-playing", "true");
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
    localStorage.setItem("portfolio-volume", newVol.toString());
  };

  return (
    <div 
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <audio
        ref={audioRef}
        src={bgMusic}
        loop
      />
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, width: 0, x: 20 }}
            animate={{ opacity: 1, width: "auto", x: 0 }}
            exit={{ opacity: 0, width: 0, x: 20 }}
            className="overflow-hidden glass-panel flex items-center px-3 py-2"
          >
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={handleVolumeChange}
              className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={togglePlay}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/5 backdrop-blur-md transition-colors hover:border-primary/50 hover:bg-white/10"
      >
        {isPlaying ? (
          volume > 0.5 ? <Volume2 className="h-4 w-4 text-primary" /> : <Volume1 className="h-4 w-4 text-primary" />
        ) : (
          <VolumeX className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
        )}
        
        {/* Animated rings when playing */}
        {isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full border border-primary/30"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </button>
    </div>
  );
}
