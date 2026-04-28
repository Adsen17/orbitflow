"use client";

import { useState } from "react";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { useGravity } from "@/store/gravity-store";
import { GravityController } from "@/components/gravity/GravityController";
import { TaskModal } from "@/components/ui/TaskModal";

export default function BoardPage() {
  const { isGravityActive } = useGravity();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const content = (
    <div className="w-full h-[calc(100vh-120px)] flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="gravity-item text-3xl font-heading font-bold mb-2">Kanban Board</h1>
          <p className="gravity-item text-muted">Manage your tasks and drag them to the Black Hole to delete.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="gravity-item px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all"
        >
          + Add Task
        </button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4 snap-x">
        <KanbanBoard />
      </div>

      <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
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
