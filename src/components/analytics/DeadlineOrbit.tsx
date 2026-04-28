"use client";

import { motion } from "framer-motion";

const tasks = [
  { id: 1, title: "Design System", distance: 1, angle: 45, color: "bg-primary" },
  { id: 2, title: "API Route", distance: 1, angle: 135, color: "bg-accent" },
  { id: 3, title: "Bug Fix", distance: 2, angle: 220, color: "bg-danger" },
  { id: 4, title: "Documentation", distance: 2, angle: 310, color: "bg-warning" },
  { id: 5, title: "User Testing", distance: 3, angle: 90, color: "bg-primary" },
  { id: 6, title: "Deployment", distance: 3, angle: 270, color: "bg-accent" },
];

export function DeadlineOrbit() {
  // distance 1 = close deadline (inner orbit)
  // distance 3 = far deadline (outer orbit)

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center overflow-hidden">
      {/* Center - Today */}
      <div className="absolute z-10 w-16 h-16 rounded-full bg-background border-2 border-primary shadow-[0_0_30px_rgba(124,58,237,0.3)] flex items-center justify-center">
        <span className="text-xs font-bold font-heading">Today</span>
      </div>

      {/* Orbit 1 */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[40%] h-[40%] rounded-full border border-primary/20 border-dashed"
      >
        {tasks.filter(t => t.distance === 1).map((task) => (
          <div 
            key={task.id}
            className={`absolute w-4 h-4 rounded-full ${task.color} shadow-lg group cursor-pointer hover:scale-150 transition-transform`}
            style={{
              top: `${50 - Math.sin(task.angle * Math.PI / 180) * 50}%`,
              left: `${50 + Math.cos(task.angle * Math.PI / 180) * 50}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-card px-2 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border">
              {task.title}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Orbit 2 */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute w-[70%] h-[70%] rounded-full border border-accent/20 border-dashed"
      >
        {tasks.filter(t => t.distance === 2).map((task) => (
          <div 
            key={task.id}
            className={`absolute w-3 h-3 rounded-full ${task.color} shadow-lg group cursor-pointer hover:scale-150 transition-transform`}
            style={{
              top: `${50 - Math.sin(task.angle * Math.PI / 180) * 50}%`,
              left: `${50 + Math.cos(task.angle * Math.PI / 180) * 50}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-card px-2 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border">
              {task.title}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Orbit 3 */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute w-[100%] h-[100%] rounded-full border border-warning/20 border-dashed"
      >
        {tasks.filter(t => t.distance === 3).map((task) => (
          <div 
            key={task.id}
            className={`absolute w-2 h-2 rounded-full ${task.color} shadow-lg group cursor-pointer hover:scale-150 transition-transform`}
            style={{
              top: `${50 - Math.sin(task.angle * Math.PI / 180) * 50}%`,
              left: `${50 + Math.cos(task.angle * Math.PI / 180) * 50}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-card px-2 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border">
              {task.title}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
