// Initial data, simulating a database.
const INITIAL_CANDIDATES = [
  {
    id: '1',
    name: 'Alice Johnson',
    role: 'Senior Frontend Developer',
    experience: `Expert in React, TypeScript, and Next.js with 8+ years of experience building scalable web applications. Proficient in state management with Redux and Zustand. Experience with CI/CD pipelines and agile methodologies. Led a team of 4 developers at TechCorp. BSc in Computer Science.`,
  },
  {
    id: '2',
    name: 'Bob Williams',
    role: 'Full-Stack Engineer',
    experience: `Versatile developer with 5 years of experience across the stack. Backend proficiency in Node.js and Python (Django). Frontend skills in Vue.js and Angular. Strong understanding of database design (PostgreSQL, MongoDB) and RESTful API development. Deployed applications on AWS.`,
  },
  {
    id: '3',
    name: 'Charlie Brown',
    role: 'Junior UI/UX Designer',
    experience: `Recent graduate with a passion for user-centric design. Skilled in Figma, Sketch, and Adobe XD. Portfolio includes several academic and personal projects focused on mobile app design and prototyping. Strong understanding of design principles and user research methods.`,
  },
];

let candidates = [...INITIAL_CANDIDATES];

// Simulate network delay
const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const fetchCandidates = async () => {
  console.log('Fetching candidates...');
  await delay(1000); // Simulate 1 second network delay
  console.log('Candidates fetched.');
  return [...candidates];
};

export const addCandidate = async (candidateData) => {
    console.log('Adding candidate...');
    await delay(500);
    const newCandidate = {
        ...candidateData,
        id: Date.now().toString(),
    };
    candidates = [newCandidate, ...candidates];
    console.log('Candidate added.');
    return newCandidate;
};

export const deleteCandidate = async (candidateId) => {
    console.log(`Deleting candidate ${candidateId}...`);
    await delay(500);
    const initialLength = candidates.length;
    candidates = candidates.filter(c => c.id !== candidateId);
    if (candidates.length < initialLength) {
        console.log('Candidate deleted.');
        return { success: true };
    } else {
        console.log('Candidate not found.');
        return { success: false };
    }
};
