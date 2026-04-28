"use client";

import { Bell, Search, Zap, RotateCcw, Menu } from "lucide-react";
import { useGravity } from "@/store/gravity-store";
import { useState, useRef, useEffect } from "react";
import { useToastStore } from "@/store/toast-store";
import { playGravitySound } from "@/lib/audio";

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { isGravityActive, toggleGravity } = useGravity();
  const { addToast } = useToastStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-20 border-b border-border/50 bg-background/50 backdrop-blur-xl flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-white/5 text-muted"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input 
            type="text" 
            placeholder="Search tasks, projects..." 
            className="pl-10 pr-4 py-2 w-64 bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isGravityActive && (
          <button 
            onClick={() => {
              toggleGravity();
              playGravitySound(false);
              addToast('Layout has been reset.', 'info');
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all bg-card border border-border text-foreground hover:bg-card/80"
          >
            <RotateCcw className="w-4 h-4 text-muted" />
            Reset Layout
          </button>
        )}

        {!isGravityActive && (
          <button 
            onClick={() => {
              toggleGravity();
              playGravitySound(true);
              addToast(`Gravity mode activated`, 'success');
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all bg-card border border-border text-foreground hover:bg-card/80"
          >
            <Zap className="w-4 h-4" />
            Activate Gravity
          </button>
        )}

        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted hover:text-foreground transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-2xl p-4 z-50">
              <h4 className="text-sm font-bold mb-3">Notifications</h4>
              <div className="space-y-3">
                <div className="text-xs text-muted border-b border-border/50 pb-2">
                  <span className="text-primary font-medium">New Task</span> assigned to you.
                </div>
                <div className="text-xs text-muted">
                  <span className="text-accent font-medium">Project Backend</span> is complete.
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent border border-border cursor-pointer overflow-hidden flex items-center justify-center hover:opacity-80 transition-opacity">
          <span className="text-white font-bold text-sm">JD</span>
        </div>
      </div>
    </header>
  );
}
