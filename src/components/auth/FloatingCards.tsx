"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function FloatingCards() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const cards = [
    {
      id: 1,
      title: "Design System",
      status: "In Progress",
      color: "bg-primary/20 text-primary border-primary/30",
      delay: 0,
      yOffset: -20,
      xOffset: -30,
    },
    {
      id: 2,
      title: "API Integration",
      status: "Todo",
      color: "bg-accent/20 text-accent border-accent/30",
      delay: 0.2,
      yOffset: 30,
      xOffset: 40,
    },
    {
      id: 3,
      title: "Gravity Physics",
      status: "Done",
      color: "bg-danger/20 text-danger border-danger/30",
      delay: 0.4,
      yOffset: -50,
      xOffset: 20,
    },
    {
      id: 4,
      title: "Launch OrbitFlow",
      status: "High Priority",
      color: "bg-warning/20 text-warning border-warning/30",
      delay: 0.6,
      yOffset: 40,
      xOffset: -40,
    },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden bg-background">
      {/* Grid background */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background z-0" />

      {/* Floating Cards */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ 
              opacity: 1, 
              x: mousePosition.x * card.xOffset * 2,
              y: mousePosition.y * card.yOffset * 2,
            }}
            transition={{
              opacity: { duration: 0.8, delay: card.delay },
              x: { type: "spring", stiffness: 50, damping: 20 },
              y: { type: "spring", stiffness: 50, damping: 20 },
            }}
            className={`absolute w-64 p-4 rounded-2xl glass flex flex-col gap-3 ${
              card.id === 1 ? "-mt-40 -ml-40" : 
              card.id === 2 ? "mt-40 ml-20" : 
              card.id === 3 ? "-mt-20 ml-60" : 
              "mt-20 -ml-60"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className={`text-xs px-2 py-1 rounded-full border ${card.color}`}>
                {card.status}
              </span>
              <div className="w-6 h-6 rounded-full bg-border flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-foreground/20" />
              </div>
            </div>
            <h3 className="text-foreground font-heading font-medium">{card.title}</h3>
            <div className="h-2 w-full bg-background rounded-full overflow-hidden">
              <div className="h-full bg-primary/50 w-2/3 rounded-full" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
