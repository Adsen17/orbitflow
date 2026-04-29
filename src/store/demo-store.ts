import { create } from 'zustand';
import { Task } from '@/components/kanban/KanbanBoard';

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  tasksCount: number;
  deadline: string;
  status: string;
  color: string;
}

const defaultTasks: Task[] = [
  { id: "1", title: "Design Landing Page", columnId: "todo", priority: "high" },
  { id: "2", title: "Setup Supabase Auth", columnId: "todo", priority: "high" },
  { id: "3", title: "Create Kanban Components", columnId: "in_progress", priority: "medium" },
  { id: "4", title: "Fix Matter.js Performance", columnId: "in_progress", priority: "low" },
  { id: "5", title: "Initialize Next.js", columnId: "done", priority: "medium" },
];

const defaultProjects: Project[] = [
  {
    id: "1",
    name: "OrbitFlow Frontend",
    description: "Building the next-gen task manager with gravity mechanics.",
    progress: 75,
    tasksCount: 24,
    deadline: "Oct 15, 2026",
    status: "Active",
    color: "primary"
  },
  {
    id: "2",
    name: "Supabase Backend API",
    description: "Database schema, row level security, and edge functions.",
    progress: 40,
    tasksCount: 12,
    deadline: "Oct 20, 2026",
    status: "Active",
    color: "accent"
  },
  {
    id: "3",
    name: "Marketing Website",
    description: "Landing page and SEO optimization for launch.",
    progress: 100,
    tasksCount: 8,
    deadline: "Sep 30, 2026",
    status: "Completed",
    color: "warning"
  }
];

interface DemoState {
  tasks: Task[];
  projects: Project[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  removeTask: (taskId: string) => void;
  updateTaskColumn: (taskId: string, newColumnId: string) => void;
  reorderTasks: (newTasks: Task[]) => void;
  addProject: (project: Omit<Project, 'id' | 'progress' | 'tasksCount' | 'status' | 'color'>) => void;
  resetWorkspace: () => void;
}

export const useDemoStore = create<DemoState>((set) => ({
  tasks: defaultTasks,
  projects: defaultProjects,
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { ...task, id: Math.random().toString(36).substring(2, 9) }]
  })),
  removeTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter((t) => t.id !== taskId)
  })),
  updateTaskColumn: (taskId, newColumnId) => set((state) => ({
    tasks: state.tasks.map((t) =>
      t.id === taskId ? { ...t, columnId: newColumnId } : t
    )
  })),
  reorderTasks: (newTasks) => set({ tasks: newTasks }),
  addProject: (project) => set((state) => ({
    projects: [...state.projects, {
      ...project,
      id: Math.random().toString(36).substring(2, 9),
      progress: 0,
      tasksCount: 0,
      status: "Active",
      color: "primary",
    }]
  })),
  resetWorkspace: () => set({ tasks: defaultTasks, projects: defaultProjects }),
}));
