'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs } from '@/components/ui/tabs';
import { IconCheck, IconCode, IconRoad, IconClipboardText, IconUsers } from '@tabler/icons-react';
import apiClient from '@/lib/api';
import ExplanationModal from './ExplanationModal';

export default function DashboardClient({ roadmap }) {
  if (!roadmap) return null;

  const [explanation, setExplanation] = useState('');
  const [isExplainModalOpen, setIsExplainModalOpen] = useState(false);

  const handleExplainCareer = async (pathTitle) => {
    setIsExplainModalOpen(true);
    setExplanation('The AI is thinking...');
    try {
      const response = await apiClient.post('/analysis/explain-career', {
        career_path: pathTitle,
        target_language: 'en'
      });
      setExplanation(response.data.explanation);
    } catch (error) {
      setExplanation('Sorry, an error occurred while generating the explanation.');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' } }
  };

  const tabs = roadmap.career_paths.map(path => ({
    title: path.title,
    value: path.title.toLowerCase().replace(/\s+/g, '-'),
    is_primary: path.is_primary,
    content: (
      <div className="w-full overflow-hidden relative h-full rounded-2xl p-6 md:p-10 text-white bg-gradient-to-br from-neutral-900 to-neutral-800 border border-neutral-700">
        <div className="flex justify-between items-start gap-4">
          <div>
            <p className="text-2xl font-bold mb-4">{path.title}</p>
            <p className="text-sm font-normal text-neutral-300">{path.description}</p>
          </div>
          <button
            onClick={() => handleExplainCareer(path.title)}
            title="Explain to Parents"
            className="text-xs bg-neutral-700 text-neutral-300 px-3 py-2 rounded-full hover:bg-neutral-600 flex-shrink-0 flex items-center gap-2 transition-colors"
          >
            <IconUsers size={16} /> Explain
          </button>
        </div>
        {path.is_primary && (
          <PrimaryPathAnalysis analysis={roadmap.primary_path_analysis} />
        )}
      </div>
    ),
  }));

  return (
    <motion.div
      className="container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="lg:col-span-1 flex flex-col gap-8">
        <SkillsCard skills={roadmap.inferred_skills} variants={itemVariants} />
        <ResumeImprovementsCard improvements={roadmap.resume_improvements} variants={itemVariants} />
      </div>
      
      <div className="lg:col-span-2">
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-white mb-4">Recommended Career Paths</h2>
          <div className="[perspective:1000px] relative b flex flex-col max-w-5xl mx-auto w-full items-start justify-start">
             <Tabs tabs={tabs} />
          </div>
        </motion.div>
      </div>
      
      {isExplainModalOpen && (
        <ExplanationModal
          content={explanation}
          onClose={() => setIsExplainModalOpen(false)}
        />
      )}
    </motion.div>
  );
}

// --- SUB-COMPONENTS ---

function PrimaryPathAnalysis({ analysis }) {
  const itemVariants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } };
  return (
    <motion.div className="mt-8" initial="hidden" animate="visible" transition={{ staggerChildren: 0.1 }}>
      <motion.div variants={itemVariants} className="p-4 rounded-lg bg-neutral-950/50 border border-cyan-900 mb-6">
        <h4 className="font-semibold text-lg text-cyan-400 flex items-center gap-2"><IconCode size={20}/> Project Suggestion</h4>
        <p className="text-base font-bold mt-2 text-white">{analysis.project_suggestion.title}</p>
        <p className="text-sm font-normal text-neutral-300 mt-1">{analysis.project_suggestion.description}</p>
      </motion.div>
      <motion.div variants={itemVariants} className="mb-6">
          <h4 className="font-semibold text-lg text-amber-400">Skill Gaps to Address</h4>
          <div className="flex flex-wrap gap-2 mt-2">
              {analysis.skill_gaps.map((gap, i) => (<span key={i} className="text-xs bg-amber-900/50 text-amber-300 px-2 py-1 rounded-full border border-amber-700">{gap}</span>))}
          </div>
      </motion.div>
      <motion.div variants={itemVariants}>
        <h4 className="font-semibold text-lg text-lime-400 flex items-center gap-2"><IconRoad size={20}/> Your Learning Roadmap</h4>
        <div className="relative mt-4 pl-6 border-l-2 border-lime-900">
          {analysis.learning_roadmap.map((item) => (
            <motion.div key={item.step} className="mb-8 relative" variants={itemVariants}>
              <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-lime-500 border-4 border-lime-900"></div>
              <p className="text-base font-bold text-white">{item.action}</p>
              <p className="text-sm font-normal text-neutral-400">{item.resources}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SkillsCard({ skills, variants }) {
    const proficiencyColors = {'Expert': 'bg-green-900/50 text-green-300 border-green-700','Proficient': 'bg-sky-900/50 text-sky-300 border-sky-700','Beginner': 'bg-gray-700 text-gray-300 border-gray-600'};
    return (
        <motion.div variants={variants} className="p-6 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Inferred Skills</h3>
            <div className="flex flex-wrap gap-2">{skills.map((skill, i) => (<div key={i} className={`px-3 py-1 text-sm rounded-full border ${proficiencyColors[skill.proficiency] || 'bg-gray-700'}`}>{skill.skill} <span className="opacity-70 text-xs">({skill.proficiency})</span></div>))}</div>
        </motion.div>
    );
}

function ResumeImprovementsCard({ improvements, variants }) {
    return (
        <motion.div variants={variants} className="p-6 bg-neutral-900 border border-neutral-800 rounded-2xl">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><IconClipboardText/> Resume Improvements</h3>
            <ul className="space-y-2">{improvements.map((item, i) => (<li key={i} className="flex items-start gap-3 text-sm text-neutral-300"><IconCheck size={18} className="text-green-500 mt-0.5 flex-shrink-0" /><span>{item}</span></li>))}</ul>
        </motion.div>
    );
}
