import React, { useState, useEffect } from 'react';
import { Project, ProjectTimeline } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, timeline: ProjectTimeline, description: string) => void;
  projectToEdit?: Project;
}

export function ProjectModal({ isOpen, onClose, onSave, projectToEdit }: ProjectModalProps) {
  const [name, setName] = useState('');
  const [timeline, setTimeline] = useState<ProjectTimeline>(ProjectTimeline.NEAR);
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (projectToEdit) {
        setName(projectToEdit.name);
        setTimeline(projectToEdit.timeline);
        setDescription(projectToEdit.description);
      } else {
        setName('');
        setTimeline(ProjectTimeline.NEAR);
        setDescription('');
      }
    }
  }, [isOpen, projectToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name, timeline, description);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1500]" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">{projectToEdit ? 'Edit Project' : 'Project Details'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="projectName" className="block text-sm font-medium text-gray-700">Project Name</label>
              <input
                type="text"
                id="projectName"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="projectTimeline" className="block text-sm font-medium text-gray-700">Project Timeline</label>
              <select
                id="projectTimeline"
                value={timeline}
                onChange={e => setTimeline(e.target.value as ProjectTimeline)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                {Object.values(ProjectTimeline).map(tl => (
                  <option key={tl} value={tl}>{tl}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                id="projectDescription"
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              {projectToEdit ? 'Update Project' : 'Save Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}