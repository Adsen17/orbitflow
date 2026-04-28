"use client";

import { useGravity } from "@/store/gravity-store";
import { GravityController } from "@/components/gravity/GravityController";
import { FolderKanban, MoreVertical, Calendar, CheckSquare } from "lucide-react";
import { useState } from "react";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { useDemoStore } from "@/store/demo-store";

export default function ProjectsPage() {
  const { isGravityActive } = useGravity();
  const { projects } = useDemoStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const content = (
    <div className="w-full h-full pb-20">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="gravity-item text-3xl font-heading font-bold mb-2">Projects</h1>
          <p className="gravity-item text-muted">Manage your workspaces and track overall progress.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="gravity-item px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all"
        >
          + New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="gravity-item group flex flex-col p-6 rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 shadow-sm hover:shadow-[0_10px_40px_rgba(124,58,237,0.15)] cursor-pointer relative"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${project.color}/10`}>
                <FolderKanban className={`w-6 h-6 text-${project.color}`} />
              </div>
              <button className="w-8 h-8 rounded-lg hover:bg-background flex items-center justify-center text-muted transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="text-xl font-heading font-bold mb-2">{project.name}</h3>
            <p className="text-sm text-muted mb-6 line-clamp-2 h-10">{project.description}</p>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Progress</span>
                  <span className={`text-${project.color}`}>{project.progress}%</span>
                </div>
                <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full bg-${project.color}`} 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-4 text-xs text-muted">
                  <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>{project.tasksCount} tasks</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{project.deadline}</span>
                  </div>
                </div>
                <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-${project.color}/30 text-${project.color} bg-${project.color}/10`}>
                  {project.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {projects.length === 0 && (
        <div className="w-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-border/50 rounded-2xl mt-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <FolderKanban className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-heading font-bold mb-2">No projects yet</h3>
          <p className="text-muted mb-6 max-w-sm">Create your first project to start tracking tasks and managing your workflow.</p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all"
          >
            Create First Project
          </button>
        </div>
      )}
      
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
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
