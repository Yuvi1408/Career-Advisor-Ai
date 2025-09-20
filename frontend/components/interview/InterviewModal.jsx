'use client';
import InterviewChat from './InterviewChat';
import { IconX } from '@tabler/icons-react';
import { motion } from 'framer-motion';

export default function InterviewModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl w-full max-w-4xl h-[90vh] flex flex-col"
      >
        <div className="flex justify-between items-center p-4 border-b border-neutral-800 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">AI Mock Interviewer</h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <IconX size={24} />
          </button>
        </div>
        <div className="flex-1 p-4 overflow-hidden">
          <InterviewChat />
        </div>
      </motion.div>
    </motion.div>
  );
}
