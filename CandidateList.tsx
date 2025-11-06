import React from 'react';
import { UserIcon, TrashIcon, SearchIcon } from './icons';

const CandidateSkeleton = () => (
  <div className="p-3 flex items-center gap-3">
    <div className="p-2 rounded-full bg-slate-200 w-10 h-10 animate-pulse"></div>
    <div className="flex-grow space-y-2">
      <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse"></div>
      <div className="h-3 bg-slate-200 rounded w-1/2 animate-pulse"></div>
    </div>
  </div>
);


const CandidateList = ({ candidates, totalCandidates, isLoading, selectedCandidateId, onSelectCandidate, onDeleteCandidate, searchQuery, onSearchChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 flex-shrink-0">
        <h2 className="text-lg font-semibold mb-3">
          Candidates {isLoading ? '' : `(${candidates.length})`}
        </h2>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full block pl-9 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition"
          />
        </div>
      </div>
      <div className="overflow-y-auto p-2">
        {isLoading ? (
          <div className="divide-y divide-slate-100">
            <CandidateSkeleton />
            <CandidateSkeleton />
            <CandidateSkeleton />
          </div>
        ) : candidates.length > 0 ? (
          <ul className="divide-y divide-slate-100">
            {candidates.map((candidate) => (
              <li
                key={candidate.id}
                onClick={() => onSelectCandidate(candidate)}
                className={`p-3 flex justify-between items-center rounded-lg cursor-pointer transition-colors ${
                  selectedCandidateId === candidate.id
                    ? 'bg-sky-100'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${ selectedCandidateId === candidate.id ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    <UserIcon />
                  </div>
                  <div>
                    <p className={`font-semibold ${selectedCandidateId === candidate.id ? 'text-sky-800' : 'text-slate-800'}`}>{candidate.name}</p>
                    <p className={`text-sm ${selectedCandidateId === candidate.id ? 'text-sky-700' : 'text-slate-500'}`}>{candidate.role}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCandidate(candidate.id);
                  }}
                  className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                  aria-label={`Delete ${candidate.name}`}
                >
                  <TrashIcon />
                </button>
              </li>
            ))}
          </ul>
        ) : (
            <div className="text-center py-10 text-slate-500">
                {totalCandidates > 0 ? (
                    <>
                        <p>No candidates match your search.</p>
                        <p className="text-sm">Try a different name or role.</p>
                    </>
                ) : (
                    <>
                        <p>No candidates found.</p>
                        <p className="text-sm">Click "Add Candidate" to begin.</p>
                    </>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default CandidateList;