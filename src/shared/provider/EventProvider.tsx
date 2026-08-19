import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

type TriggerTypes = "keyboard" | "touch";

export type EventContextPayload = {
  timestamp: number;
  triggerType: TriggerTypes;
};

type StepHandler = (payload: EventContextPayload) => void;

interface EventContextType {
  isEvent: boolean;
  triggerType: TriggerTypes;
  subscribeStep: (handler: StepHandler) => () => void;
}

const EventContext = createContext<EventContextType | null>(null);

export const EventProvider = ({ children }: { children: ReactNode }) => {
  const handlerRef = useRef<StepHandler | null>(null);
  const [isEvent, setIsEvent] = useLocalStorage<boolean>("isEvent", false);
  const [triggerType, setTriggerType] = useLocalStorage<TriggerTypes>("triggerType", "keyboard");

  const tapCountRef = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleTrigger = () => setIsEvent(true);

  const subscribeStep = (handler: StepHandler) => {
    handlerRef.current = handler;
    
    return () => {
      if (handlerRef.current === handler) {
        handlerRef.current = null;
      }
    };
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey) {
        e.preventDefault();
        handleTrigger();
        setTriggerType("keyboard");
        handlerRef.current?.({ timestamp: Date.now(), triggerType: "keyboard" });
      }
    };

    const handleTouchStart = (e: globalThis.TouchEvent) => {
      const target = e.target as HTMLElement | null;

      const isSecretTarget = !!target?.closest("[data-secret-trigger]");

      if (!isSecretTarget || e.touches.length > 1) return;

      tapCountRef.current += 1;

      if (timerRef.current) clearTimeout(timerRef.current);

      if (tapCountRef.current === 3) {
        handleTrigger();
        setTriggerType("touch");
        tapCountRef.current = 0;
        handlerRef.current?.({ timestamp: Date.now(), triggerType: "touch" });
      } else {
        timerRef.current = setTimeout(() => {
          tapCountRef.current = 0;
        }, 400);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <EventContext.Provider value={{ isEvent, triggerType, subscribeStep }}>
      {children}
    </EventContext.Provider>
  );
};

export const useGlobalEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("EventProvider missing");
  return context;
};