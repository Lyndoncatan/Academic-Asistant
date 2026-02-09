'use client';

import { useState } from 'react';
import { PDFUploader } from '@/components/pdf-uploader';
import { ProcessingStatus } from '@/components/processing-status';
import { ResultDisplay } from '@/components/result-display';

export type ProcessingState = 'idle' | 'processing' | 'success' | 'error';

export interface ProcessingResult {
  pdf_base64: string;
  metadata: {
    original_filename: string;
    action_items_identified: number;
    constraints_identified: number;
  };
}

export default function Home() {
  const [state, setState] = useState<ProcessingState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    setState('processing');
    setError(null);
    setUploadedFileName(file.name);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/process-pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process PDF');
      }

      setResult(data);
      setState('success');
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setError(null);
    setResult(null);
    setUploadedFileName(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Academic Lab Assistant
          </h1>
          <p className="text-lg text-slate-600">
            Transform your lab assignments with AI-powered humanized drafting
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto">
          {state === 'idle' && (
            <PDFUploader onFileUpload={handleFileUpload} />
          )}

          {state === 'processing' && (
            <ProcessingStatus fileName={uploadedFileName || 'Your PDF'} />
          )}

          {state === 'success' && result && (
            <ResultDisplay
              result={result}
              onReset={handleReset}
            />
          )}

          {state === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                Processing Error
              </h3>
              <p className="text-red-700 mb-4">{error}</p>
              <p className="text-sm text-red-600 mb-6">
                Common issues:
              </p>
              <ul className="text-sm text-red-600 space-y-1 mb-6">
                <li>• Make sure OPENAI_API_KEY is set in your environment</li>
                <li>• Ensure the PDF contains readable text</li>
                <li>• Try a smaller PDF file if processing times out</li>
              </ul>
              <button
                onClick={handleReset}
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="max-w-2xl mx-auto mt-12 text-center text-sm text-slate-600">
          <p>
            This tool uses OpenAI GPT-4o to humanize academic content while
            maintaining integrity and accuracy.
          </p>
        </div>
      </div>
    </main>
  );
}
