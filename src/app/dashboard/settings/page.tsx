"use client";

import { useGravity } from "@/store/gravity-store";
import { useTheme } from "@/store/theme-store";
import { GravityController } from "@/components/gravity/GravityController";
import { User, Moon, Sun, Monitor, Zap, RotateCcw, Volume2 } from "lucide-react";
import { useState, useEffect } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { useDemoStore } from "@/store/demo-store";
import { useToastStore } from "@/store/toast-store";

export default function SettingsPage() {
  const { isGravityActive } = useGravity();
  const { theme, setTheme } = useTheme();
  const { resetWorkspace } = useDemoStore();
  const { addToast } = useToastStore();
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [gravityIntensity, setGravityIntensity] = useState('Medium');
  const [microAnimations, setMicroAnimations] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line
    setSoundEnabled(localStorage.getItem("orbitflow_sound") !== "disabled");
  }, []);

  const handleToggleSound = (enabled: boolean) => {
    setSoundEnabled(enabled);
    localStorage.setItem("orbitflow_sound", enabled ? "enabled" : "disabled");
    addToast(`Sound effects ${enabled ? 'enabled' : 'disabled'}`, 'info');
  };

  const handleReset = () => {
    resetWorkspace();
    addToast("Workspace reset successfully", "success");
  };

  const content = (
    <div className="w-full h-full pb-20 max-w-4xl">
      <div className="mb-8">
        <h1 className="gravity-item text-3xl font-heading font-bold mb-2">Settings</h1>
        <p className="gravity-item text-muted">Manage your preferences and workspace settings.</p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <section className="gravity-item p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Profile
          </h2>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent border-2 border-border" />
            <div>
              <h3 className="font-bold text-lg">John Doe</h3>
              <p className="text-muted text-sm">john@orbitflow.app</p>
            </div>
            <button className="ml-auto px-4 py-2 bg-background border border-border hover:bg-white/5 rounded-xl text-sm font-medium transition-colors">
              Edit Profile
            </button>
          </div>
        </section>

        {/* Appearance */}
        <section className="gravity-item p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
            <Moon className="w-5 h-5 text-accent" /> Appearance
          </h2>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <button 
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-colors ${
                theme === 'light' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50 text-foreground'
              }`}
            >
              <Sun className={`w-6 h-6 ${theme === 'light' ? 'text-primary' : ''}`} />
              <span className="font-medium text-sm">Light</span>
            </button>
            <button 
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-colors ${
                theme === 'dark' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50 text-foreground'
              }`}
            >
              <Moon className={`w-6 h-6 ${theme === 'dark' ? 'text-primary' : ''}`} />
              <span className="font-medium text-sm">Dark</span>
            </button>
            <button 
              onClick={() => setTheme('system')}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-colors ${
                theme === 'system' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50 text-foreground'
              }`}
            >
              <Monitor className={`w-6 h-6 ${theme === 'system' ? 'text-primary' : ''}`} />
              <span className="font-medium text-sm">System</span>
            </button>
          </div>
        </section>

        {/* Sound Settings */}
        <div className="gravity-item p-6 md:p-8 rounded-3xl glass border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-heading font-bold flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-primary" />
                Sound Effects
              </h2>
              <p className="text-sm text-muted mt-1">Enable or disable UI sound effects.</p>
            </div>
            
            <button
              onClick={() => handleToggleSound(!soundEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                soundEnabled ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span className="sr-only">Toggle sound</span>
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  soundEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Gravity Preferences */}
        <section className="gravity-item p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-warning" /> Gravity Mechanics
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-3">Gravity Intensity</label>
              <div className="grid grid-cols-3 gap-4">
                {['Low', 'Medium', 'Extreme'].map((intensity) => (
                  <button 
                    key={intensity}
                    onClick={() => setGravityIntensity(intensity)}
                    className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                      gravityIntensity === intensity
                        ? intensity === 'Extreme' ? 'border-danger bg-danger/10 text-danger' : 'border-primary bg-primary/10 text-primary'
                        : 'border-border/50 text-muted hover:border-primary/50 hover:text-foreground'
                    }`}
                  >
                    {intensity}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-sm">Enable Micro-animations</p>
                <p className="text-xs text-muted">Hover effects and smooth transitions</p>
              </div>
              <button
                onClick={() => setMicroAnimations(!microAnimations)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  microAnimations ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span className="sr-only">Toggle micro-animations</span>
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    microAnimations ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="gravity-item p-6 rounded-2xl border border-danger/30 bg-danger/5">
          <h2 className="text-xl font-heading font-bold text-danger mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Reset Workspace</p>
                <p className="text-xs text-muted">Delete all tasks and projects permanently.</p>
              </div>
              <button 
                onClick={() => setIsResetModalOpen(true)}
                className="px-4 py-2 border border-danger/50 text-danger hover:bg-danger/10 rounded-xl text-sm font-medium transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
          </div>
        </section>
      </div>
      
      <ConfirmModal 
        isOpen={isResetModalOpen}
        title="Reset Workspace"
        message="Are you sure you want to reset the workspace? This will restore the initial demo tasks and projects and delete any changes."
        confirmText="Yes, reset it"
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleReset}
      />
    </div>
  );

  return (
    <div className="w-full h-full">
      {isGravityActive ? (
        <GravityController isActive={isGravityActive}>
          {content}
        </GravityController>
      ) : (
        content
      )}
    </div>
  );
}
