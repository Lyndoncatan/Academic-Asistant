'use client';

import { useEffect, useState } from 'react';

interface ProcessingStatusProps {
  fileName: string;
}

const STEPS = [
  { id: 1, label: 'Extracting text from PDF', duration: 2000 },
  { id: 2, label: 'Analyzing structure & constraints', duration: 1500 },
  { id: 3, label: 'Generating humanized response', duration: 5000 },
  { id: 4, label: 'Creating output PDF', duration: 2000 },
];

export function ProcessingStatus({ fileName }: ProcessingStatusProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentDuration = 0;
    STEPS.forEach((step, index) => {
      if (index === currentStep) {
        const timer = setTimeout(() => {
          if (currentStep < STEPS.length - 1) {
            setCurrentStep(currentStep + 1);
          }
        }, step.duration);

        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            const next = prev + Math.random() * 30;
            return Math.min(next, 90);
          });
        }, 500);

        return () => {
          clearTimeout(timer);
          clearInterval(progressInterval);
        };
      }
      currentDuration += step.duration;
    });
  }, [currentStep]);

  useEffect(() => {
    if (currentStep === STEPS.length - 1) {
      setProgress(100);
    }
  }, [currentStep]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Processing Your Assignment
        </h2>
        <p className="text-slate-600">
          File: <span className="font-medium">{fileName}</span>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isUpcoming = index > currentStep;

          return (
            <div key={step.id} className="flex items-start gap-4">
              {/* Status Indicator */}
              <div className="flex-shrink-0 mt-1">
                {isCompleted ? (
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : isCurrent ? (
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300" />
                )}
              </div>

              {/* Step Label */}
              <div className="flex-1">
                <p
                  className={`font-medium ${
                    isCurrent
                      ? 'text-blue-600'
                      : isCompleted
                        ? 'text-green-600'
                        : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tips */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Tip:</span> Processing typically takes
          10-15 seconds. Please don't close this window.
        </p>
      </div>
    </div>
  );
}
