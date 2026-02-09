'use client';

import React from "react"

import { useState, useRef } from 'react';
import { Upload } from 'lucide-react';

interface PDFUploaderProps {
  onFileUpload: (file: File) => void;
}

export function PDFUploader({ onFileUpload }: PDFUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf') {
        onFileUpload(file);
      } else {
        alert('Please upload a PDF file');
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`
        border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
        transition-all duration-200 bg-white
        ${isDragActive
          ? 'border-blue-500 bg-blue-50'
          : 'border-slate-300 hover:border-slate-400'
        }
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileInputChange}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-3">
        <div className={`
          w-12 h-12 rounded-lg flex items-center justify-center
          ${isDragActive ? 'bg-blue-200 text-blue-600' : 'bg-slate-100 text-slate-500'}
        `}>
          <Upload size={24} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">
            Upload Your Lab Assignment
          </h3>
          <p className="text-slate-600 text-sm">
            Drag and drop your PDF here, or click to browse
          </p>
        </div>

        <div className="pt-4">
          <p className="text-xs text-slate-500">
            Supported format: PDF (up to 50MB)
          </p>
        </div>
      </div>
    </div>
  );
}
