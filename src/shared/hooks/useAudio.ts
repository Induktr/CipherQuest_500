import { useRef, useState, useEffect } from "react";
import { useSoundSettings } from "../provider/SoundProvider";

export const useAudio = (src: string = "../../../assets/sounds") => {
    const [isPlaying, setIsPlaying] = useState(false);
    const { isMuted } = useSoundSettings();
    
    const ref = useRef<HTMLAudioElement>(null);

    const toggle = async () => {
        const auidoEl = ref.current;
        if (!auidoEl) return;
        if(isPlaying) {
            auidoEl.pause();
        } else {
            try {
              await auidoEl.play();
            } catch (error) {
                if(error instanceof Error) console.error("Ошибка вxоспроизведения аудио:", error);
            }
        };
    };

    useEffect(() => {
        if (!ref.current && src) ref.current = new Audio(src);
        
        const auidoEl = ref.current;
        if (!auidoEl) return;
        
        if (ref.current) ref.current.muted = isMuted;
        
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        auidoEl.src = src;
        auidoEl.addEventListener("play", handlePlay);
        auidoEl.addEventListener("pause", handlePause);
        auidoEl.addEventListener("ended", handlePause);

        return () => {
            auidoEl?.removeEventListener("play", handlePlay);
            auidoEl?.removeEventListener("pause", handlePause);
            auidoEl?.removeEventListener("ended", handlePause);
        };
    }, [isMuted, src]);

    return { isPlaying: isPlaying, play: () => ref.current?.play(), pause: () => ref.current?.pause(), toggle: toggle }
};