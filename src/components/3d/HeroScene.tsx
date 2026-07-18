import { useEffect, useRef, useState } from "react";

export function HeroScene() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isFirstPlay, setIsFirstPlay] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isFirstPlay) return;

    const abortController = new AbortController();

    const attemptPlayWithAudio = async () => {
      // The video starts muted via the HTML attributes so it at least plays visually
      try {
        // Attempt to unmute and play
        video.muted = false;
        await video.play();
      } catch (error) {
        console.log("Autoplay with audio blocked. Playing muted and waiting for interaction...");
        
        // Ensure it keeps playing muted while we wait for interaction
        video.muted = true;
        video.play().catch(e => console.log("Muted fallback play failed:", e));
        
        // Wait for first interaction to unmute and restart the video with audio
        const handleInteraction = async () => {
          if (!videoRef.current) return;
          
          videoRef.current.muted = false;
          // Restart the video so they hear the full audio from the beginning
          videoRef.current.currentTime = 0;
          try {
            await videoRef.current.play();
          } catch (e) {
            console.log("Playback failed after interaction:", e);
          }
        };

        // Add one-time listeners for user interaction
        const options = { once: true, signal: abortController.signal };
        window.addEventListener("click", handleInteraction, options);
        window.addEventListener("scroll", handleInteraction, options);
        window.addEventListener("keydown", handleInteraction, options);
      }
    };

    attemptPlayWithAudio();

    return () => {
      abortController.abort(); // Cleanup listeners if component unmounts
    };
  }, [isFirstPlay]);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isFirstPlay) {
      setIsFirstPlay(false);
      // First playback finished. Mute video and loop silently.
      video.muted = true;
      video.play().catch(e => console.log("Silent loop play failed:", e));
      
      // Dispatch event to trigger the background music
      window.dispatchEvent(new Event("start-bg-music"));
    } else {
      // Keep looping silently
      video.play().catch(e => console.log("Silent loop play failed:", e));
    }
  };

  return (
    <div className="absolute inset-0 z-[1] overflow-hidden transition-opacity duration-1000 ease-in-out">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isFirstPlay ? undefined : true} // Force mute after first play
        onEnded={handleVideoEnded}
        className="w-full h-full object-cover object-[75%_center] transition-all duration-1000 ease-in-out"
      >
        <source src="/heroBg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent pointer-events-none"></div>
    </div>
  );
}

