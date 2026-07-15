"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type RobotContextType = {
  hoverMessage: string | null;
  setHoverMessage: (msg: string | null) => void;
};

const RobotContext = createContext<RobotContextType | undefined>(undefined);

export function RobotProvider({ children }: { children: ReactNode }) {
  const [hoverMessage, setHoverMessage] = useState<string | null>(null);
  return (
    <RobotContext.Provider value={{ hoverMessage, setHoverMessage }}>
      {children}
    </RobotContext.Provider>
  );
}

export function useRobot() {
  const ctx = useContext(RobotContext);
  if (!ctx) {
    // Safe fallback if used outside the provider — avoids crashing the page
    return { hoverMessage: null, setHoverMessage: () => {} };
  }
  return ctx;
}
