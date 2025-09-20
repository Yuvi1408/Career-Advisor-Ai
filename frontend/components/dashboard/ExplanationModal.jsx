'use client';
import { IconX } from '@tabler/icons-react';
import { motion } from 'framer-motion';

export default function ExplanationModal({ content, onClose }) {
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
        className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl w-full max-w-lg"
      >
        <div className="flex justify-between items-center p-4 border-b border-neutral-800">
          <h2 className="text-xl font-bold text-white">Simplified Explanation</h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <IconX size={24} />
          </button>
        </div>
        <div className="p-6 text-neutral-300 leading-relaxed">
          {content}
        </div>
      </motion.div>
    </motion.div>
  );
}
