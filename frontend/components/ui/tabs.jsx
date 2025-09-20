'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils'; // You will need to create this utility file

export const Tabs = ({ tabs: propTabs, containerClassName, activeTabClassName, tabClassName, contentClassName }) => {
  const [active, setActive] = useState(propTabs.find(tab => tab.is_primary) || propTabs[0]);
  
  return (
    <>
      <div className={cn("flex flex-row items-center justify-start [perspective:1000px] relative overflow-auto sm:overflow-visible no-visible-scrollbar max-w-full w-full", containerClassName)}>
        {propTabs.map((tab) => (
          <button
            key={tab.title}
            onClick={() => setActive(tab)}
            className={cn("relative px-4 py-2 rounded-full text-sm font-medium text-white transition-colors duration-300", tabClassName)}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {active.value === tab.value && (
              <motion.div
                layoutId="clickedbutton"
                transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                className={cn("absolute inset-0 bg-neutral-800 rounded-full", activeTabClassName)}
              />
            )}
            <span className="relative block">{tab.title}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={active.value}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={cn("mt-6 w-full", contentClassName)}
      >
        {active.content}
      </motion.div>
    </>
  );
};