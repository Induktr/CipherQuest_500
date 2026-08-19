import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
        if(error instanceof Error) console.error(`Ошибка чтения ${key} из localStorage:`, error);
        return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      if(error instanceof Error) console.error(`Ошибка записи ${key} в localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}