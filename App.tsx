import React, { useState, useRef, useCallback } from 'react';
import { LatLngExpression } from 'leaflet';
import { Feature, Geometry } from 'geojson';
import { v4 as uuidv4 } from 'uuid';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { MapContainer } from './components/MapContainer';
import { Sidebar } from './components/Sidebar';
import { ProjectModal } from './components/ProjectModal';
import { LandmarkModal } from './components/LandmarkModal';
import { Project, Landmark, ModalState, ProjectTimeline } from './types';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [landmarks, setLandmarks] = useState<Landmark[]>([]);
  const [modalState, setModalState] = useState<ModalState>(null);
  const [isAddingLandmark, setIsAddingLandmark] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  
  const mapRef = useRef<HTMLDivElement>(null);

  const handleShapeDrawn = useCallback((feature: Feature<Geometry>) => {
    setModalState({ type: 'project.new', feature });
  }, []);

  const handleSaveProject = (name: string, timeline: ProjectTimeline, description: string) => {
    if (modalState?.type === 'project.edit') {
      const { project } = modalState;
      setProjects(prevProjects =>
        prevProjects.map(p =>
          p.id === project.id
            ? { ...p, name, timeline, description }
            : p
        )
      );
    } else if (modalState?.type === 'project.new') {
      const newProject: Project = {
        id: uuidv4(),
        name,
        timeline,
        description,
        feature: modalState.feature,
      };
      setProjects(prevProjects => [...prevProjects, newProject]);
    }
    setModalState(null);
  };

  const handleEditProject = (project: Project) => {
    setModalState({ type: 'project.edit', project });
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prevProjects => prevProjects.filter(p => p.id !== id));
  };
  
  const handleAddLandmarkClick = () => {
    setIsAddingLandmark(true);
  };

  const handleMapClickForLandmark = useCallback((latlng: LatLngExpression) => {
    if (isAddingLandmark) {
      setModalState({ type: 'landmark', latlng });
      setIsAddingLandmark(false);
    }
  }, [isAddingLandmark]);

  const handleSaveLandmark = (name: string) => {
    if (modalState?.type === 'landmark' && modalState.latlng) {
      const newLandmark: Landmark = {
        id: uuidv4(),
        name,
        position: modalState.latlng,
      };
      setLandmarks(prevLandmarks => [...prevLandmarks, newLandmark]);
      setModalState(null);
    }
  };

  const closeModal = () => {
    setModalState(null);
    setIsAddingLandmark(false);
  };

  const exportMap = async (format: 'png' | 'pdf') => {
    if (!mapRef.current) return;
    setIsExporting(true);

    // Hide leaflet controls during export
    const controls = mapRef.current.querySelectorAll('.leaflet-control-container');
    controls.forEach(control => (control as HTMLElement).style.display = 'none');

    try {
      const canvas = await html2canvas(mapRef.current, { useCORS: true });
      if (format === 'png') {
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = 'toronto-projects-map.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        const imgData = canvas.toDataURL('image/jpeg', 0.9);
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
        pdf.save('toronto-projects-map.pdf');
      }
    } catch (error) {
      console.error('Error exporting map:', error);
      alert('Could not export map. Please try again.');
    } finally {
      // Show leaflet controls again
      controls.forEach(control => (control as HTMLElement).style.display = '');
      setIsExporting(false);
    }
  };

  const projectModalOpen = modalState?.type === 'project.new' || modalState?.type === 'project.edit';
  const projectToEdit = modalState?.type === 'project.edit' ? modalState.project : undefined;

  return (
    <div className="flex h-screen w-screen font-sans text-gray-800">
      {isExporting && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[2000]">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <h3 className="text-xl font-semibold">Exporting Map...</h3>
            <p className="text-gray-600 mt-2">Please wait a moment.</p>
          </div>
        </div>
      )}

      <Sidebar 
        projects={projects}
        onDeleteProject={handleDeleteProject}
        onEditProject={handleEditProject}
        onAddLandmark={handleAddLandmarkClick}
        isAddingLandmark={isAddingLandmark}
        onExportPNG={() => exportMap('png')}
        onExportPDF={() => exportMap('pdf')}
      />
      <main className="flex-1 h-full">
        <MapContainer 
          ref={mapRef}
          projects={projects}
          landmarks={landmarks}
          onShapeDrawn={handleShapeDrawn}
          isAddingLandmark={isAddingLandmark}
          onMapClick={handleMapClickForLandmark}
        />
      </main>

      <ProjectModal
        isOpen={projectModalOpen}
        projectToEdit={projectToEdit}
        onClose={closeModal}
        onSave={handleSaveProject}
      />

      <LandmarkModal
        isOpen={modalState?.type === 'landmark'}
        onClose={closeModal}
        onSave={handleSaveLandmark}
      />
    </div>
  );
}