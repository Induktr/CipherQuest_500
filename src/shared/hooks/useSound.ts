import { useRef, useState, useEffect } from "react";
import { useSoundSettings } from "../provider/SoundProvider";

export const useSound = (src: string = "../../../assets/sounds") => {
    const [isPlaying, setIsPlaying] = useState(false);
    const { isMuted } = useSoundSettings();
    
    const ref = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (!src) return;

        const audio = new Audio(src);
        ref.current = audio;
        if (!audio) return;
        
        const handlePlay = () => setIsPlaying(true);

        audio.addEventListener("play", handlePlay);

        return () => {
            audio?.removeEventListener("play", handlePlay);
        };
    }, [src]);

    useEffect(() => {
        if (ref.current) {
          ref.current.muted = isMuted;
        }
    }, [isMuted]);

    return { isPlaying: isPlaying, play: () => ref.current?.play() }
};