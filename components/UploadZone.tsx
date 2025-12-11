import React, { useCallback } from 'react';
import { Upload, Sun, ImageIcon } from 'lucide-react';

interface UploadZoneProps {
  onImageSelected: (file: File) => void;
  isDragOver?: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onImageSelected }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageSelected(event.target.files[0]);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      onImageSelected(event.dataTransfer.files[0]);
    }
  }, [onImageSelected]);

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  return (
    <div 
      className="w-full max-w-2xl mx-auto mt-10"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <label 
        htmlFor="solar-upload" 
        className="group flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-space-700 rounded-2xl cursor-pointer bg-space-900/50 hover:bg-space-800/80 hover:border-solar-500 transition-all duration-300 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 z-10 text-gray-400 group-hover:text-solar-400 transition-colors">
          <div className="mb-4 relative">
             <div className="absolute inset-0 bg-solar-500 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full" />
             <Sun className="w-12 h-12 mb-2 relative z-10" />
          </div>
          <p className="mb-2 text-sm font-medium">
            <span className="font-bold text-white">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">SOHO, SDO, LASCO, or White-light Solar Images</p>
        </div>
        <input 
          id="solar-upload" 
          type="file" 
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};