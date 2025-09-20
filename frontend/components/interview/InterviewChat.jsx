'use client';
import { useState, useRef, useEffect } from 'react';
import apiClient from '@/lib/api';
import toast from 'react-hot-toast';

const MarkdownRenderer = ({ content }) => {
    const html = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />');
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default function InterviewChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('Tiruchirappalli');
  const [isSessionStarted, setIsSessionStarted] = useState(false);
  const messagesEndRef = useRef(null);
  
  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages]);

  const handleStartSession = async (e) => {
    e.preventDefault();
    if (!role) return toast.error("Please enter a job role.");

    setIsLoading(true);
    const initialMessage = "Let's begin the interview.";
    setMessages([{ role: 'user', parts: initialMessage }]);
    
    try {
        const res = await apiClient.post('/interview/chat', { role, location, history: [], user_message: initialMessage });
        setMessages(prev => [...prev, res.data]);
        setIsSessionStarted(true);
    } catch (error) {
        toast.error("Failed to start session.");
        setMessages([]);
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', parts: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const res = await apiClient.post('/interview/chat', { role, location, history: messages, user_message: input });
        setMessages(prev => [...prev, res.data]);
    } catch (error) {
        toast.error("An error occurred.");
    } finally {
        setIsLoading(false);
    }
  };

  if (!isSessionStarted) {
    return (
        <form onSubmit={handleStartSession} className="p-6 bg-neutral-900 h-full flex flex-col justify-center">
            <h2 className="text-2xl font-semibold mb-4 text-center">Interview Setup</h2>
            <div className="mb-4">
                <label htmlFor="role" className="block text-sm font-medium text-neutral-400">Job Role</label>
                <input type="text" id="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g., Software Engineer" className="mt-1 block w-full p-2 border border-neutral-700 rounded-lg bg-neutral-800 text-white" required />
            </div>
            <div className="mb-4">
                <label htmlFor="location" className="block text-sm font-medium text-neutral-400">Job Location</label>
                <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full p-2 border border-neutral-700 rounded-lg bg-neutral-800 text-white" required />
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg disabled:bg-neutral-600 hover:bg-blue-700 transition-colors">Start Interview</button>
        </form>
    );
  }

  return (
    <div className="flex flex-col h-full bg-neutral-900">
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`my-2 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-neutral-800 text-neutral-300'}`}>
               <MarkdownRenderer content={msg.parts} />
            </div>
          </div>
        ))}
        {isLoading && <div className="text-left"><div className="inline-block p-3 rounded-lg bg-neutral-800 text-neutral-500">Typing...</div></div>}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="p-4 border-t border-neutral-800">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Your answer..." className="w-full p-2 border border-neutral-700 rounded-lg bg-neutral-800 text-white" disabled={isLoading} />
      </form>
    </div>
  );
}
