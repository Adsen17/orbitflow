"use client";

import { memo } from "react";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Task } from "./KanbanBoard";

interface BlackHoleZoneProps {
  isActive: boolean;
  swallowedTask: Task | null;
}

export const BlackHoleZone = memo(function BlackHoleZone({ isActive, swallowedTask }: BlackHoleZoneProps) {
  const { setNodeRef } = useDroppable({
    id: "blackhole",
  });

  return (
    <div
      ref={setNodeRef}
      className={`w-full h-full min-h-[300px] rounded-3xl flex flex-col items-center justify-center transition-all duration-500 overflow-hidden relative ${
        isActive 
          ? "bg-black border border-danger/50 shadow-[0_0_50px_rgba(239,68,68,0.3)]" 
          : "bg-card/20 border border-border/50 border-dashed"
      }`}
    >
      {/* Black Hole Event Horizon */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "radial-gradient(circle at center, transparent 20%, rgba(239,68,68,0.2) 60%, black 100%)"
        }}
      />
      
      {/* The Singularity */}
      <div 
        className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-700 ${
          isActive 
            ? "bg-black shadow-[0_0_30px_#EF4444,inset_0_0_20px_#EF4444] scale-110" 
            : "bg-background shadow-none scale-100"
        }`}
      >
        <Trash2 className={`w-8 h-8 transition-colors duration-500 ${isActive ? "text-danger animate-pulse" : "text-muted"}`} />
      </div>

      <p className={`mt-6 text-sm font-medium transition-colors duration-500 z-10 ${isActive ? "text-danger" : "text-muted"}`}>
        {isActive ? "Release to collapse" : "Drag here to delete"}
      </p>

      {/* Swallowed Task Animation */}
      <AnimatePresence>
        {swallowedTask && (
          <motion.div
            key={swallowedTask.id}
            initial={{ scale: 1, opacity: 1, rotate: 0, filter: "brightness(1) blur(0px)" }}
            animate={{ scale: 0, opacity: 0, rotate: 1080, filter: "brightness(2) blur(8px)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="absolute z-20 w-48 p-4 glass border-danger/30 rounded-xl flex flex-col gap-2 pointer-events-none"
            style={{
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
            }}
          >
            <h4 className="text-sm font-bold text-white line-clamp-1">{swallowedTask.title}</h4>
            <div className="h-1 w-full bg-danger/50 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
