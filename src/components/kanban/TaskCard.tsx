"use client";

import { memo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "./KanbanBoard";
import { GripVertical, MoreHorizontal } from "lucide-react";

export const TaskCard = memo(function TaskCard({ task }: { task: Task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: "Task", task } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const priorityColor = 
    task.priority === "high" ? "bg-danger/20 text-danger border-danger/30 shadow-[0_4px_20px_rgba(239,68,68,0.15)]" :
    task.priority === "medium" ? "bg-warning/20 text-warning border-warning/30" :
    "bg-accent/20 text-accent border-accent/30";

  // Simulate "heaviness" based on priority by adjusting opacity or styling if needed
  const weightStyle = task.priority === "high" ? "font-bold" : "font-normal";

  if (isDragging) {
    return (
      <div 
        ref={setNodeRef} 
        style={style}
        className="w-full h-24 rounded-xl border-2 border-primary/50 bg-card/50 backdrop-blur-sm opacity-50"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`gravity-item group w-full p-4 rounded-xl glass border-t border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 shadow-sm hover:shadow-[0_8px_30px_rgba(124,58,237,0.15)] flex flex-col gap-3 relative cursor-grab active:cursor-grabbing`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className={`text-sm text-foreground leading-tight ${weightStyle} group-hover:text-primary transition-colors`}>
          {task.title}
        </h3>
        <button className="text-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${priorityColor}`}>
          {task.priority}
        </span>
        <div 
          {...attributes} 
          {...listeners}
          className="text-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1 rounded-md hover:bg-white/5"
        >
          <GripVertical className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
});
