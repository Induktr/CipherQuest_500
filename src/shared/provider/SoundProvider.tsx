import { createContext, useContext, useState } from 'react';

const SoundContext = createContext({
  isMuted: false,
  toggleMute: () => {},
});

export const SoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMuted, setIsMuted] = useState(false);
  const toggleMute = () => setIsMuted((prev) => !prev);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSoundSettings = () => useContext(SoundContext);