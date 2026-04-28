"use client";

import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { useDemoStore } from "@/store/demo-store";
import { useToastStore } from "@/store/toast-store";

export function ProjectModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const { addProject } = useDemoStore();
  const { addToast } = useToastStore();

  const isFormValid = name.trim().length > 0 && description.trim().length > 0 && deadline.trim().length > 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden glass z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold">New Project</h2>
          <button 
            onClick={onClose}
            className="p-2 -mr-2 rounded-xl text-muted hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          addProject({ name, description, deadline });
          addToast("Project created successfully", "success");
          setName("");
          setDescription("");
          setDeadline("");
          onClose();
        }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Project Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
              placeholder="E.g. Mobile App Redesign"
              autoFocus
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors resize-none h-20"
              placeholder="Short description..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Deadline</label>
            <input 
              type="text" 
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
              placeholder="e.g. Dec 31, 2026"
              required
            />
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
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
