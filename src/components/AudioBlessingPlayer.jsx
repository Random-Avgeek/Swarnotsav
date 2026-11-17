import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * AudioBlessingPlayer
 * Plays the bundled ambient audio when the user toggles it on.
 */
export const AudioBlessingPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const playAttemptRef = useRef(0);

  const toggleAudio = () => {
    if (isPlayingRef.current) {
      playAttemptRef.current += 1;
      audioRef.current.pause();
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    const audio = audioRef.current || new Audio('/Ambience.mp3');
    audio.loop = true;
    audio.volume = 0.15;
    audioRef.current = audio;
    isPlayingRef.current = true;

    const attempt = ++playAttemptRef.current;
    audio.play()
      .then(() => {
        if (playAttemptRef.current === attempt) setIsPlaying(true);
      })
      .catch((error) => {
        if (playAttemptRef.current === attempt) {
          isPlayingRef.current = false;
          setIsPlaying(false);
          console.warn("Ambient audio could not be played:", error);
        }
      });
  };

  useEffect(() => {
    return () => {
      playAttemptRef.current += 1;
      audioRef.current?.pause();
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <motion.button
        type="button"
        onClick={toggleAudio}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-2 px-3.5 py-2.5 rounded-full p-[1.5px] bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_20px_rgba(212,175,55,0.4)] backdrop-blur-md"
        aria-label={isPlaying ? "Mute Royal Ambient Music" : "Play Royal Ambient Music"}
      >
        <div className="flex items-center gap-2 bg-[#140E06] group-hover:bg-[#1C1409] px-3 py-1.5 rounded-full border border-[#BF953F]/50 transition-colors">
          {isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 text-[#FCF6BA] animate-pulse" />
              <span className="font-sans text-xs font-semibold text-[#FCF6BA] tracking-wider uppercase hidden sm:inline">
                Ambiance On
              </span>
              <span className="flex gap-0.5 items-end h-3">
                <span className="w-0.5 h-2 bg-[#FCF6BA] animate-bounce" />
                <span className="w-0.5 h-3 bg-[#FCF6BA] animate-bounce [animation-delay:0.2s]" />
                <span className="w-0.5 h-1.5 bg-[#FCF6BA] animate-bounce [animation-delay:0.4s]" />
              </span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-[#BF953F]" />
              <span className="font-sans text-xs font-semibold text-[#BF953F] tracking-wider uppercase hidden sm:inline">
                Play Ambiance
              </span>
            </>
          )}
        </div>
      </motion.button>
    </div>
  );
};
