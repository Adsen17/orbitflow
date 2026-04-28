"use client";

import { useGravity } from "@/store/gravity-store";
import { CheckCircle2, Clock, AlertCircle, LayoutDashboard } from "lucide-react";
import dynamic from "next/dynamic";
import { motion, Variants } from "framer-motion";

const GravityController = dynamic(
  () => import("@/components/gravity/GravityController").then((mod) => mod.GravityController),
  { ssr: false }
);

const AreaChart = dynamic(() => import('recharts').then(mod => mod.AreaChart), { ssr: false });
const Area = dynamic(() => import('recharts').then(mod => mod.Area), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const data = [
  { name: 'Mon', tasks: 4 },
  { name: 'Tue', tasks: 7 },
  { name: 'Wed', tasks: 5 },
  { name: 'Thu', tasks: 10 },
  { name: 'Fri', tasks: 8 },
  { name: 'Sat', tasks: 2 },
  { name: 'Sun', tasks: 6 },
];

export default function DashboardPage() {
  const { isGravityActive } = useGravity();

  const content = (
    <motion.div 
      className="w-full h-full pb-20"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="gravity-item text-3xl font-heading font-bold mb-2">Welcome back</h1>
        <p className="gravity-item text-muted">Here&apos;s an overview of your workspace today.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">Total Tasks</span>
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-heading font-bold">42</span>
            <p className="text-sm text-accent mt-1">+12% from last week</p>
          </div>
        </div>

        <div className="gravity-item p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">Completed</span>
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-heading font-bold">28</span>
            <p className="text-sm text-muted mt-1">Don&apos;t forget to update your preferences.</p>
          </div>
        </div>

        <div className="gravity-item p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-muted font-medium">In Progress</span>
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-heading font-bold">10</span>
            <p className="text-sm text-muted mt-1">Keep it up</p>
          </div>
        </div>

        <div className="gravity-item p-6 rounded-2xl bg-card border border-danger/50 shadow-sm flex flex-col gap-4 bg-danger/5">
          <div className="flex justify-between items-center">
            <span className="text-danger font-medium">Overdue</span>
            <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-danger" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-heading font-bold text-danger">4</span>
            <p className="text-sm text-danger mt-1">Requires attention</p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="gravity-item lg:col-span-2 p-6 rounded-2xl bg-card border border-border shadow-sm">
          <h3 className="text-lg font-heading font-bold mb-6">Task Completion Activity</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '8px' }}
                  itemStyle={{ color: '#E5E7EB' }}
                />
                <Area type="monotone" dataKey="tasks" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#colorTasks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border shadow-sm">
          <h3 className="text-lg font-heading font-bold mb-6">Recent Tasks</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-xl border border-border/50 bg-background/50 flex items-center justify-between group hover:border-primary/50 transition-colors cursor-grab active:cursor-grabbing">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-danger' : i === 2 ? 'bg-warning' : 'bg-accent'}`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">Update API Endpoints</p>
                    <p className="text-xs text-muted">Frontend Project</p>
                  </div>
                </div>
                <span className="text-xs text-muted">2h ago</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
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
