"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { Column } from "./Column";
import { TaskCard } from "./TaskCard";
import { BlackHoleZone } from "./BlackHoleZone";

import { useDemoStore } from "@/store/demo-store";
import { useToastStore } from "@/store/toast-store";
import { playBlackHoleSound } from "@/lib/audio";

export type Task = {
  id: string;
  title: string;
  columnId: string;
  priority: "low" | "medium" | "high";
};


const columns = [
  { id: "todo", title: "To Do" },
  { id: "in_progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export function KanbanBoard() {
  const tasks = useDemoStore((state) => state.tasks);
  const reorderTasks = useDemoStore((state) => state.reorderTasks);
  const removeTask = useDemoStore((state) => state.removeTask);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [blackHoleActive, setBlackHoleActive] = useState(false);
  const [swallowedTask, setSwallowedTask] = useState<Task | null>(null);
  const addToast = useToastStore((state) => state.addToast);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const tasksByColumn = useMemo(() => {
    const map = new Map<string, Task[]>();
    columns.forEach(col => map.set(col.id, []));
    tasks.forEach(task => {
      if (map.has(task.columnId)) {
        map.get(task.columnId)!.push(task);
      }
    });
    return map;
  }, [tasks]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      // Convert vertical scroll to horizontal scroll
      if (e.deltaY !== 0 && e.deltaX === 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    if (over.id === "blackhole") {
      setBlackHoleActive(true);
      return;
    } else {
      setBlackHoleActive(false);
    }

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeTask = tasks.find((t) => t.id === activeId);
    const overTask = tasks.find((t) => t.id === overId);

    if (!activeTask) return;

    if (activeTask && overTask && activeTask.columnId !== overTask.columnId) {
      const activeIndex = tasks.findIndex((t) => t.id === activeId);
      const overIndex = tasks.findIndex((t) => t.id === overId);

      const newTasks = [...tasks];
      // Create a shallow copy of the task object to avoid mutating the state directly
      newTasks[activeIndex] = { ...newTasks[activeIndex], columnId: newTasks[overIndex].columnId };
      reorderTasks(arrayMove(newTasks, activeIndex, overIndex));
    }

    const isOverColumn = columns.find((c) => c.id === overId);
    if (isOverColumn && activeTask.columnId !== isOverColumn.id) {
      const activeIndex = tasks.findIndex((t) => t.id === activeId);
      const newTasks = [...tasks];
      // Create a shallow copy of the task object to avoid mutating the state directly
      newTasks[activeIndex] = { ...newTasks[activeIndex], columnId: isOverColumn.id };
      reorderTasks(arrayMove(newTasks, activeIndex, newTasks.length - 1));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      setBlackHoleActive(false);
      return;
    }

    if (over && over.id === "blackhole") {
      // Swallowed by black hole!
      const taskToDelete = tasks.find(t => t.id === active.id);
      if (taskToDelete) {
        setSwallowedTask(taskToDelete);
        removeTask(String(active.id));
        
        // Add toast and play sound
        playBlackHoleSound();
        addToast("Task collapsed into the void.", "warning");
        
        setTimeout(() => {
          setSwallowedTask(null);
        }, 1000);
      }
    } else if (active.id !== over?.id) {
      const activeIndex = tasks.findIndex((t) => t.id === active.id);
      const overIndex = tasks.findIndex((t) => t.id === over?.id);
      reorderTasks(arrayMove(tasks, activeIndex, overIndex));
    }

    setActiveTask(null);
    setBlackHoleActive(false);
  };

  return (
    <div ref={scrollContainerRef} className="h-full w-full overflow-x-auto snap-x snap-mandatory flex gap-6 pb-4 scroll-smooth">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 flex gap-6 pb-4 min-w-max">
          {columns.map((col) => (
            <div key={col.id} className="snap-start w-[300px] flex-shrink-0">
              <Column
                column={col}
                tasks={tasksByColumn.get(col.id) || []}
              />
            </div>
          ))}
        </div>

        {/* Black Hole Zone on the right */}
        <div className="w-48 shrink-0 flex items-center justify-center border-l border-border/50 pl-6 relative">
          <BlackHoleZone isActive={blackHoleActive} swallowedTask={swallowedTask} />
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className={`rotate-3 scale-105 transition-transform ${blackHoleActive ? 'scale-50 opacity-50 blur-sm' : ''}`}>
              <TaskCard task={activeTask} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
