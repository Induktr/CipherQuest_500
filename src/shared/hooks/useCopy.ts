import { useState, useCallback } from "react";

interface UseCopyOptions {
  resetInterval?: number;
}

export const useCopy = ({ resetInterval = 2000 }: UseCopyOptions = {}) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      if (!navigator?.clipboard) {
        console.warn("Clipboard API не поддерживается в этом браузере");
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        setCopiedText(text);
        setIsCopied(true);

        setTimeout(() => {
          setIsCopied(false);
        }, resetInterval);

        return true;
      } catch (error) {
        if(error instanceof Error) console.error("Ошибка при копировании в буфер:", error);
        setIsCopied(false);
        return false;
      }
    },
    [resetInterval]
  );

  return { copy, isCopied, copiedText };
};