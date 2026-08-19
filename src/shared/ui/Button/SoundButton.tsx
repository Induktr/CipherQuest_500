import type { FC } from "react";

import Button from "./Button";

import { Volume2, VolumeX } from "lucide-react";

import type { AudioButtonProps } from "../../types/standart";
import { useSoundSettings, SoundProvider } from "../../provider/SoundProvider";

export const SoundButton: FC<Partial<AudioButtonProps>> = ({ children, className }) => {
  const { isMuted, toggleMute } = useSoundSettings();

  return (
    <Button onClick={toggleMute} className={className}>
      {isMuted ? <VolumeX color='#62748e' width="16" height="16" /> : <Volume2 color='#00E5FF' width="16" height="16" />}
      {children}
    </Button>
  );
};