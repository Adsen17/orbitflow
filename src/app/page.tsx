"use client";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles, Layout, Zap, Box, LayoutDashboard, Shield } from "lucide-react";
import { motion } from "framer-motion";

const GravityController = dynamic(
  () => import("@/components/gravity/GravityController").then((mod) => mod.GravityController),
  { ssr: false }
);

export default function LandingPage() {
  const [gravityActive, setGravityActive] = useState(false);

  return (
    <GravityController isActive={gravityActive}>
      <div className="min-h-screen bg-background overflow-hidden relative selection:bg-primary/30 selection:text-primary">
        
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />
        <motion.div 
          className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Navbar */}
        <nav className="relative z-20 flex justify-between items-center p-6 lg:px-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="font-heading font-bold text-white text-xl">O</span>
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight">OrbitFlow</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login" className="px-5 py-2.5 rounded-xl font-medium hover:bg-white/5 transition-colors">
              Log in
            </Link>
            <Link href="/register" className="px-5 py-2.5 rounded-xl font-medium bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40">
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 text-primary mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Reimagining Productivity</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight max-w-5xl leading-[1.1] mb-8"
          >
            A task manager that moves with your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient">momentum.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted max-w-2xl mb-12 leading-relaxed"
          >
            OrbitFlow brings physical interactions to your digital workspace. 
            Drag, drop, and throw your tasks into the void. Managing projects has never felt this kinetic.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="/dashboard" className="px-8 py-4 rounded-full font-medium bg-white text-black hover:bg-white/90 transition-all flex items-center gap-2 text-lg">
              Try Demo <ArrowRight className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setGravityActive(!gravityActive)}
              className={`px-8 py-4 rounded-full font-medium border-2 transition-all flex items-center gap-2 text-lg ${
                gravityActive 
                  ? "border-accent text-accent bg-accent/10 shadow-[0_0_20px_rgba(34,197,94,0.3)]" 
                  : "border-primary/50 text-foreground hover:border-primary hover:bg-primary/10"
              }`}
            >
              <Zap className={`w-5 h-5 ${gravityActive ? "animate-pulse" : ""}`} />
              {gravityActive ? "Deactivate Gravity" : "Activate Gravity"}
            </button>
          </motion.div>
        </main>

        {/* Floating Dashboard Elements (Gravity targets) */}
        <div className="absolute inset-x-0 bottom-[-100px] h-[400px] pointer-events-none flex justify-center gap-8 px-8 overflow-hidden hidden md:flex">
          <div className="gravity-item pointer-events-auto w-64 h-48 rounded-2xl glass border-primary/20 p-6 flex flex-col gap-4 shadow-xl transform -rotate-6 mt-20">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Layout className="w-6 h-6 text-primary" />
            </div>
            <div className="h-4 w-3/4 bg-white/10 rounded-full" />
            <div className="h-4 w-1/2 bg-white/10 rounded-full" />
          </div>
          
          <div className="gravity-item pointer-events-auto w-80 h-64 rounded-2xl bg-card border border-border p-6 shadow-2xl transform rotate-3 z-10 mt-32">
            <h3 className="font-heading font-bold text-lg mb-4">Current Sprint</h3>
            <div className="space-y-3">
              <div className="h-10 w-full bg-background rounded-lg border border-border flex items-center px-3 gap-3">
                <div className="w-4 h-4 rounded border border-primary" />
                <div className="h-2 w-1/2 bg-white/20 rounded-full" />
              </div>
              <div className="h-10 w-full bg-background rounded-lg border border-border flex items-center px-3 gap-3">
                <div className="w-4 h-4 rounded border border-accent" />
                <div className="h-2 w-3/4 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
          
          <div className="gravity-item pointer-events-auto w-64 h-56 rounded-2xl glass border-accent/20 p-6 flex flex-col gap-4 shadow-xl transform rotate-12 mt-12">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <Box className="w-6 h-6 text-accent" />
            </div>
            <div className="h-20 w-full bg-white/5 rounded-xl border border-white/10" />
          </div>
        </div>
      </div>
      
      {/* Why OrbitFlow Section */}
      <section className="py-32 px-4 bg-background relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Built for the modern mind</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">Stop using rigid lists. Experience a workspace that feels alive, interactive, and satisfying to use.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(124,58,237,0.1)]">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Kinetic Interactions</h3>
              <p className="text-muted leading-relaxed">Turn on Gravity Mode to detach your UI. Throw elements, bounce tasks, and enjoy physics-based micro-interactions.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-card border border-border hover:border-accent/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(34,197,94,0.1)]">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <Box className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Black Hole Deletion</h3>
              <p className="text-muted leading-relaxed">Say goodbye to boring delete confirmations. Drag your completed tasks into the event horizon and watch them collapse.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-card border border-border hover:border-warning/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(245,158,11,0.1)]">
              <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center mb-6">
                <Layout className="w-7 h-7 text-warning" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Deadline Orbits</h3>
              <p className="text-muted leading-relaxed">Visualize your priorities with our unique orbit analytics. Closer planets mean nearer deadlines.</p>
            </div>
          </div>
        </div>
      </section>

    </GravityController>
  );
}
