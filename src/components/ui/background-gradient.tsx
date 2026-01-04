import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "motion/react";

export const BackgroundGradient = ({
  children,
  className,
  containerClassName,
  animate = true,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  animate?: boolean;
}) => {
  return (
    <div className={cn("relative p-[2px] rounded-3xl", containerClassName)}>
      {/* Moving glow border */}
      <motion.div
        animate={
          animate
            ? { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
            : undefined
        }
        transition={
          animate
            ? {
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }
            : undefined
        }
        className={cn(
          "absolute inset-0 rounded-3xl z-0 blur-md",
          "bg-[linear-gradient(120deg,#05250B,#1e3b2c,#bad596,#9fc7a1,#05250B)]",
          "bg-[length:300%_300%]"
        )}
      />

      {/* Mask center so only border shows */}
      <div className="absolute inset-[2px] rounded-[22px] bg-[#E0E7D7] z-10" />

      {/* Content */}
      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};
