'use client';

import { Download, ArrowLeft, CheckCircle } from 'lucide-react';
import { ProcessingResult } from '@/app/page';

interface ResultDisplayProps {
  result: ProcessingResult;
  onReset: () => void;
}

export function ResultDisplay({ result, onReset }: ResultDisplayProps) {
  const handleDownload = () => {
    // Decode base64 to blob
    const binaryString = atob(result.pdf_base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Create blob and download
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `completed_${result.metadata.original_filename}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Success Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-2xl font-bold text-green-900 mb-1">
              Processing Complete!
            </h2>
            <p className="text-green-700">
              Your humanized assignment PDF is ready to download.
            </p>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">
          Processing Summary
        </h3>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Original File</p>
            <p className="font-semibold text-slate-900 break-all text-sm">
              {result.metadata.original_filename}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Action Items Found</p>
            <p className="font-semibold text-slate-900 text-lg">
              {result.metadata.action_items_identified}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Constraints Identified</p>
            <p className="font-semibold text-slate-900 text-lg">
              {result.metadata.constraints_identified}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Model Used</p>
            <p className="font-semibold text-slate-900">GPT-4o</p>
          </div>
        </div>

        {/* What Was Done */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-900 mb-3">Processing Steps</h4>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              Extracted text and structure from PDF
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              Identified action items and constraints
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              Generated humanized student-authored response
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              Created professionally formatted output PDF
            </li>
          </ul>
        </div>

        {/* Important Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-amber-900 mb-2">Important Notice</h4>
          <p className="text-sm text-amber-800">
            This tool is designed to help you understand and complete your
            assignments. Always review the generated content and make it your
            own. Submitting work that isn't genuinely your understanding may
            violate your institution's academic integrity policies.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 flex-col sm:flex-row">
        <button
          onClick={handleDownload}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
        >
          <Download size={20} />
          Download PDF
        </button>

        <button
          onClick={onReset}
          className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-900 font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
        >
          <ArrowLeft size={20} />
          Process Another
        </button>
      </div>
    </div>
  );
}
