import React, { useState, useCallback, useEffect } from 'react';
import { screenResume } from './services/geminiService';
import * as candidateService from './services/candidateService';
import CandidateList from './components/CandidateList';
import CandidateDetail from './components/CandidateDetail';
import AddCandidateModal from './components/AddCandidateModal';
import { PlusIcon } from './components/icons';

const INITIAL_JOB_DESCRIPTION = `We are seeking a highly skilled Senior Frontend Developer with at least 6 years of professional experience to join our dynamic team. The ideal candidate will have a strong background in building modern, responsive, and performant web applications.

Key Responsibilities:
- Develop and maintain user-facing features using React and TypeScript.
- Collaborate with UI/UX designers to implement design mockups.
- Optimize applications for maximum speed and scalability.
- Write clean, maintainable, and well-tested code.

Required Skills:
- 6+ years of experience with JavaScript/TypeScript.
- 4+ years of experience with React.
- Strong proficiency in HTML5, CSS3, and modern CSS frameworks like Tailwind CSS.
- Experience with state management libraries (e.g., Redux, Zustand).
- Familiarity with modern frontend build pipelines and tools (e.g., Webpack, Vite).
- Experience with RESTful APIs.
`;

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [isCandidateListLoading, setIsCandidateListLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [jobDescription, setJobDescription] = useState(INITIAL_JOB_DESCRIPTION);
  const [screeningResult, setScreeningResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadCandidates = async () => {
      setIsCandidateListLoading(true);
      setError(null);
      try {
        const fetchedCandidates = await candidateService.fetchCandidates();
        setCandidates(fetchedCandidates);
        if (fetchedCandidates.length > 0) {
          setSelectedCandidate(fetchedCandidates[0]);
        }
      } catch (err) {
        console.error("Failed to fetch candidates:", err);
        setError("Could not load candidates. Please try refreshing the page.");
      } finally {
        setIsCandidateListLoading(false);
      }
    };
    loadCandidates();
  }, []);

  const handleSelectCandidate = (candidate) => {
    if(candidate.id === selectedCandidate?.id) return;
    setSelectedCandidate(candidate);
    setScreeningResult(null);
    setError(null);
  };

  const handleScreenCandidate = useCallback(async () => {
    if (!selectedCandidate) return;

    setIsLoading(true);
    setScreeningResult(null);
    setError(null);

    try {
      const result = await screenResume(selectedCandidate.experience, jobDescription);
      setScreeningResult(result);
    } catch (err) {
      setError('Failed to screen resume. Please check the API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCandidate, jobDescription]);
  
  const addCandidate = async (candidate) => {
    try {
        const newCandidate = await candidateService.addCandidate(candidate);
        setCandidates(prev => [newCandidate, ...prev]);
        setSelectedCandidate(newCandidate);
        setScreeningResult(null);
        setError(null);
        setIsModalOpen(false);
    } catch (err) {
        console.error("Failed to add candidate:", err);
    }
  };

  const deleteCandidate = async (candidateId) => {
    try {
      await candidateService.deleteCandidate(candidateId);
      
      setCandidates(prevCandidates => {
        const remainingCandidates = prevCandidates.filter(c => c.id !== candidateId);
        
        if (selectedCandidate?.id === candidateId) {
          setSelectedCandidate(remainingCandidates.length > 0 ? remainingCandidates[0] : null);
          setScreeningResult(null);
          setError(null);
        }
        
        return remainingCandidates;
      });

    } catch (err) {
      console.error("Failed to delete candidate:", err);
    }
  };

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen w-screen bg-slate-100 flex flex-col font-sans text-slate-800">
      <header className="flex-shrink-0 bg-white border-b border-slate-200 shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900">AI Resume Screening</h1>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-sky-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
          >
            <PlusIcon />
            Add Candidate
          </button>
        </div>
      </header>
      
      <main className="flex-grow flex min-h-0">
        <div className="w-full max-w-7xl mx-auto flex min-h-0 p-4 sm:p-6 lg:p-8 gap-8">
          <div className="w-1/3 flex-shrink-0 flex flex-col min-h-0">
            <CandidateList
              candidates={filteredCandidates}
              totalCandidates={candidates.length}
              isLoading={isCandidateListLoading}
              selectedCandidateId={selectedCandidate?.id}
              onSelectCandidate={handleSelectCandidate}
              onDeleteCandidate={deleteCandidate}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>
          <div className="w-2/3 flex-grow flex flex-col min-h-0 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
              <label htmlFor="job-description" className="block text-sm font-medium text-slate-700 mb-1">
                Job Description
              </label>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={8}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition text-sm"
                placeholder="Paste the job description here..."
              />
            </div>

            <CandidateDetail
              candidate={selectedCandidate}
              onScreenCandidate={handleScreenCandidate}
              screeningResult={screeningResult}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>

      {isModalOpen && <AddCandidateModal onAdd={addCandidate} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}