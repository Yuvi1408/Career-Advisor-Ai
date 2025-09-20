'use client';
import { useState } from 'react';
import apiClient from '@/lib/api';
import toast, { Toaster } from 'react-hot-toast';
import DashboardClient from '@/components/dashboard/DashboardClient';
import InterviewModal from '@/components/interview/InterviewModal';

export default function DashboardPage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [interests, setInterests] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isParsed, setIsParsed] = useState(false);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);

  const handleFileChange = (e) => setResumeFile(e.target.files[0]);

  const handleUploadAndParse = async () => {
    if (!resumeFile) return toast.error('Please select a resume PDF first!');
    
    const formData = new FormData();
    formData.append('file', resumeFile);
    
    setIsLoading(true);
    const toastId = toast.loading('Parsing your resume...');
    
    try {
      const response = await apiClient.post('/analysis/parse-resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      localStorage.setItem('resumeText', response.data.resume_text);
      toast.success('Resume parsed successfully!', { id: toastId });
      setIsParsed(true);
    } catch (error) {
      toast.error('Failed to parse resume.', { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGenerateRoadmap = async () => {
    const resumeText = localStorage.getItem('resumeText');
    if (!resumeText) return toast.error('Please parse your resume first!');
    if (!interests) return toast.error('Please tell us your interests!');

    setIsLoading(true);
    const toastId = toast.loading('Your AI Strategist is thinking...');

    try {
        const payload = { resume_text: resumeText, user_interests: interests };
        const response = await apiClient.post('/analysis/generate-roadmap', payload);
        
        if (response.data.error) {
            toast.error(`Backend Error: ${response.data.error}`, { id: toastId });
            setRoadmap(null);
        } else {
            setRoadmap(response.data);
            toast.success('Your personalized roadmap is ready!', { id: toastId });
        }
    } catch (error) {
        toast.error('An error occurred while communicating with the server.', { id: toastId });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Toaster theme="dark" position="bottom-right" />
      
      {!roadmap ? (
        <div className="container mx-auto p-8 max-w-3xl">
          <h1 className="text-4xl font-bold mb-2">AI Career Strategist</h1>
          <p className="text-neutral-400 mb-8">Let's craft your personalized career plan.</p>
          
          <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-2xl space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Step 1: Upload Resume</h2>
              <input type="file" accept=".pdf" onChange={handleFileChange} className="mb-2 w-full text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neutral-800 file:text-neutral-300 hover:file:bg-neutral-700"/>
              <button onClick={handleUploadAndParse} disabled={isLoading || !resumeFile} className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:bg-neutral-600 hover:bg-blue-700 transition-colors">
                {isParsed ? 'Parsed ✔' : 'Parse Resume'}
              </button>
            </div>
            
            {isParsed && (
              <div>
                <h2 className="text-xl font-semibold mt-6 mb-2">Step 2: Enter Interests</h2>
                <textarea
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="e.g., I love creative problem solving, working with data..."
                    className="w-full p-2 border border-neutral-700 rounded-lg bg-neutral-800 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    rows="3"
                />
                <button onClick={handleGenerateRoadmap} disabled={isLoading} className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg disabled:bg-neutral-600 hover:bg-green-700 transition-colors">
                  Generate My Roadmap
                </button>
                 <button onClick={() => setIsInterviewModalOpen(true)} className="mt-4 ml-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  Go to Mock Interview
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <DashboardClient roadmap={roadmap} />
      )}

      {isInterviewModalOpen && (
        <InterviewModal onClose={() => setIsInterviewModalOpen(false)} />
      )}
    </div>
  );
}
