import React from 'react';
import { CheckIcon, XIcon } from './icons';

const ScoreCircle = ({ score }) => {
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (score / 100) * circumference;
  
  let colorClass = 'text-green-500';
  if (score < 70) colorClass = 'text-yellow-500';
  if (score < 40) colorClass = 'text-red-500';

  return (
    <div className="relative w-32 h-32 flex-shrink-0">
      <svg className="w-full h-full" viewBox="0 0 120 120">
        <circle
          className="text-slate-200"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
        />
        <circle
          className={`${colorClass} transition-all duration-1000 ease-out`}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${colorClass}`}>{score}</span>
        <span className="text-sm font-medium text-slate-500">Match</span>
      </div>
    </div>
  );
};

const ScreeningResultDisplay = ({ result }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
        <ScoreCircle score={result.matchScore} />
        <div>
          <h4 className="font-semibold text-slate-800">Screening Summary</h4>
          <p className="text-slate-600 text-sm">{result.summary}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <span className="bg-green-100 p-1 rounded-full text-green-600"><CheckIcon /></span>
            Strengths
          </h4>
          <ul className="space-y-2">
            {result.strengths.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-green-500 mt-1">&#8226;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <span className="bg-red-100 p-1 rounded-full text-red-600"><XIcon /></span>
            Weaknesses
          </h4>
          <ul className="space-y-2">
            {result.weaknesses.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-red-500 mt-1">&#8226;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ScreeningResultDisplay;