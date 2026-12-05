"use client";

import { useRef, useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type SpotlightCardBaseProps = {
  spotlightColor?: string;
  children: React.ReactNode;
  className?: string;
};

type SpotlightAnchorProps = SpotlightCardBaseProps &
  Omit<HTMLMotionProps<"a">, keyof SpotlightCardBaseProps> & {
    as?: "a";
  };

type SpotlightDivProps = SpotlightCardBaseProps &
  Omit<HTMLMotionProps<"div">, keyof SpotlightCardBaseProps> & {
    as: "div";
  };

type SpotlightCardProps = SpotlightAnchorProps | SpotlightDivProps;

export function SpotlightCard({
  as = "a",
  children,
  className = "",
  spotlightColor = "rgba(198, 168, 124, 0.18)",
  ...props
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const spotlightOverlay = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-px transition-opacity duration-500"
      style={{
        opacity,
        background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 65%)`,
      }}
    />
  );

  const innerContent = (
    <div className="relative z-10 flex h-full flex-col justify-between">
      {children}
    </div>
  );

  if (as === "div") {
    const divProps = props as Omit<HTMLMotionProps<"div">, keyof SpotlightCardBaseProps>;
    return (
      <motion.div
        ref={containerRef as React.RefObject<HTMLDivElement>}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setOpacity(1)}
        onMouseLeave={() => setOpacity(0)}
        className={`relative overflow-hidden ${className}`}
        {...divProps}
      >
        {spotlightOverlay}
        {innerContent}
      </motion.div>
    );
  }

  const anchorProps = props as Omit<HTMLMotionProps<"a">, keyof SpotlightCardBaseProps>;
  return (
    <motion.a
      ref={containerRef as React.RefObject<HTMLAnchorElement>}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
      {...anchorProps}
    >
      {spotlightOverlay}
      {innerContent}
    </motion.a>
  );
}
