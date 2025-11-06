import React from 'react';
import ScreeningResultDisplay from './ScreeningResultDisplay';
import { SparklesIcon } from './icons';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center text-center p-8">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
    <p className="mt-4 text-slate-600 font-semibold">AI is analyzing the resume...</p>
    <p className="text-sm text-slate-500">This may take a moment.</p>
  </div>
);

const CandidateDetail = ({ candidate, onScreenCandidate, screeningResult, isLoading, error }) => {
  if (!candidate) {
    return (
      <div className="bg-white rounded-xl shadow-md border border-slate-200 flex-grow flex items-center justify-center text-slate-500">
        <p>Select a candidate to view their details.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 flex-grow flex flex-col min-h-0">
      <div className="p-6 border-b border-slate-200 flex-shrink-0">
        <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{candidate.name}</h2>
              <p className="text-md text-sky-700 font-medium">{candidate.role}</p>
            </div>
            <button
              onClick={onScreenCandidate}
              disabled={isLoading}
              className="flex items-center gap-2 bg-sky-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              <SparklesIcon />
              {isLoading ? 'Screening...' : 'Screen with AI'}
            </button>
        </div>
      </div>
      
      <div className="p-6 overflow-y-auto flex-grow">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Resume / Experience</h3>
          <p className="text-slate-600 whitespace-pre-wrap text-sm leading-relaxed mb-6 bg-slate-50 p-4 rounded-lg border border-slate-200">
            {candidate.experience}
          </p>

          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Screening Analysis</h3>
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center p-8 bg-red-50 text-red-700 border border-red-200 rounded-lg">
              <p className="font-semibold">Screening Error</p>
              <p>{error}</p>
            </div>
          ) : screeningResult ? (
            <ScreeningResultDisplay result={screeningResult} />
          ) : (
            <div className="text-center p-8 bg-slate-50 border border-slate-200 rounded-lg text-slate-500">
                <p>Click "Screen with AI" to analyze this candidate.</p>
            </div>
          )}
      </div>
    </div>
  );
};

export default CandidateDetail;