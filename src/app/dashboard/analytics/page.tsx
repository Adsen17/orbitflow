"use client";

import { useGravity } from "@/store/gravity-store";
import { GravityController } from "@/components/gravity/GravityController";
import { DeadlineOrbit } from "@/components/analytics/DeadlineOrbit";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const productivityData = [
  { name: 'Mon', hours: 4 },
  { name: 'Tue', hours: 6 },
  { name: 'Wed', hours: 5 },
  { name: 'Thu', hours: 8 },
  { name: 'Fri', hours: 7 },
];

const priorityData = [
  { name: 'High', value: 30, color: '#EF4444' },
  { name: 'Medium', value: 50, color: '#F97316' },
  { name: 'Low', value: 20, color: '#22C55E' },
];

export default function AnalyticsPage() {
  const { isGravityActive } = useGravity();

  const content = (
    <div className="w-full h-full pb-20">
      <div className="mb-8">
        <h1 className="gravity-item text-3xl font-heading font-bold mb-2">Analytics</h1>
        <p className="gravity-item text-muted">Insights and visualizations of your workflow.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Deadline Orbit View */}
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-heading font-bold">Deadline Orbit</h3>
            <p className="text-sm text-muted">Closer planets mean nearer deadlines.</p>
          </div>
          <div className="flex-1 flex items-center justify-center min-h-[350px]">
            <DeadlineOrbit />
          </div>
        </div>

        {/* Productivity Streak */}
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-heading font-bold">Productivity Streak</h3>
            <p className="text-sm text-muted">Hours spent on tasks this week.</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1F2937', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '8px' }}
                />
                <Bar dataKey="hours" fill="#7C3AED" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Priority Distribution */}
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border flex flex-col items-center">
          <h3 className="text-lg font-heading font-bold w-full mb-2">Priority Distribution</h3>
          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 w-full">
            {priorityData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="gravity-item p-6 rounded-2xl bg-card border border-border flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-accent">14</span>
          </div>
          <h3 className="text-lg font-heading font-bold">Day Streak</h3>
          <p className="text-sm text-muted mt-2">You&apos;ve completed at least one task every day for 2 weeks.</p>
        </div>

        <div className="gravity-item p-6 rounded-2xl bg-card border border-border flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-primary">85%</span>
          </div>
          <h3 className="text-lg font-heading font-bold">Completion Rate</h3>
          <p className="text-sm text-muted mt-2">Your highest completion rate this month. Keep going!</p>
        </div>
      </div>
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
