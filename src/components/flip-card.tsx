import React from "react";
import { cn } from "@/lib/utils";

interface FlipCardProps {
  children: [React.ReactNode, React.ReactNode];
  className?: string;
}

export function FlipCard({ children, className }: FlipCardProps) {
  const [front, back] = children;
  return (
    <div className={cn("flip-card group", className)}>
      <div className="flip-card-inner">
        <div className="flip-card-front">{front}</div>
        <div className="flip-card-back">{back}</div>
      </div>
    </div>
  );
}
