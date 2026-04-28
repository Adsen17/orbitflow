"use client";

import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { useDemoStore } from "@/store/demo-store";
import { useToastStore } from "@/store/toast-store";
import { Task } from "@/components/kanban/KanbanBoard";

export function TaskModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [columnId, setColumnId] = useState("todo");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const { addTask } = useDemoStore();
  const { addToast } = useToastStore();

  const isFormValid = title.trim().length > 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="w-full max-w-md p-6 glass rounded-2xl relative shadow-2xl animate-in fade-in zoom-in duration-200 z-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-heading font-bold">New Task</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X className="w-5 h-5 text-muted hover:text-foreground" />
          </button>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          addTask({ title, columnId, priority });
          addToast("Task created successfully", "success");
          setTitle("");
          onClose();
        }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Task Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
              placeholder="E.g. Fix login bug"
              autoFocus
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={columnId}
                onChange={(e) => setColumnId(e.target.value)}
                className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors appearance-none"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task["priority"])}
                className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors appearance-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 mt-6 border-t border-border/50">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={!isFormValid}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
