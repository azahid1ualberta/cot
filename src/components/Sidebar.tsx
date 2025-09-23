import React from 'react';
import { Project } from '../types';
import { TIMELINE_COLORS } from '../constants';
import { MapPin, Trash2, Download, Pencil } from 'lucide-react';

interface SidebarProps {
  projects: Project[];
  onDeleteProject: (id: string) => void;
  onEditProject: (project: Project) => void;
  onAddLandmark: () => void;
  isAddingLandmark: boolean;
  onExportPNG: () => void;
  onExportPDF: () => void;
}

export function Sidebar({ projects, onDeleteProject, onEditProject, onAddLandmark, isAddingLandmark, onExportPNG, onExportPDF }: SidebarProps) {
  return (
    <aside className="w-96 bg-white h-full shadow-lg flex flex-col z-10">
      <header className="p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">City Projects</h1>
        <p className="text-sm text-gray-500">Toronto Geo-Visualizer</p>
      </header>
      
      <div className="p-4 space-y-4 border-b border-gray-200">
        <button
          onClick={onAddLandmark}
          disabled={isAddingLandmark}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          <MapPin size={18} />
          {isAddingLandmark ? 'Click on map...' : 'Add Landmark'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <h2 className="text-lg font-semibold p-4 sticky top-0 bg-white border-b">Projects List</h2>
        {projects.length === 0 ? (
          <p className="text-gray-500 p-4">No projects yet. Use the draw tools on the map to add one.</p>
        ) : (
          <ul>
            {projects.map(project => (
              <li key={project.id} className="border-b hover:bg-gray-50">
                <div className="p-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span
                      className="w-4 h-4 rounded-full flex-shrink-0"
                      style={{ backgroundColor: TIMELINE_COLORS[project.timeline] }}
                      title={project.timeline}
                    ></span>
                    <div className="flex-1 truncate">
                      <h3 className="font-semibold text-gray-900 truncate" title={project.name}>{project.name}</h3>
                      <p className="text-xs text-gray-500">{project.timeline}</p>
                    </div>
                  </div>
                  <div className="flex items-center flex-shrink-0">
                    <button 
                      onClick={() => onEditProject(project)}
                      className="text-gray-400 hover:text-blue-500 p-1 rounded-full transition-colors"
                      aria-label={`Edit project ${project.name}`}
                      >
                      <Pencil size={16} />
                    </button>
                    <button 
                      onClick={() => onDeleteProject(project.id)}
                      className="text-gray-400 hover:text-red-500 p-1 rounded-full transition-colors"
                      aria-label={`Delete project ${project.name}`}
                      >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="p-4 border-t border-gray-200">
        <h3 className="font-semibold mb-3">Export Map</h3>
        <div className="flex gap-3">
          <button onClick={onExportPNG} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">
            <Download size={16} /> Export as PNG
          </button>
          <button onClick={onExportPDF} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">
            <Download size={16} /> Export as PDF
          </button>
        </div>
      </footer>
    </aside>
  );
}