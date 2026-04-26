import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLOWER_STYLES } from '../types';
import { Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface JackslotProps {
  onStyleSelect: (styleId: string) => void;
  currentStyleId: string;
}

export const Jackslot: React.FC<JackslotProps> = ({ onStyleSelect, currentStyleId }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayIndex, setDisplayIndex] = useState(0);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    
    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      setDisplayIndex(Math.floor(Math.random() * FLOWER_STYLES.length));
      count++;
      
      if (count >= maxCount) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * FLOWER_STYLES.length);
        setDisplayIndex(finalIndex);
        onStyleSelect(FLOWER_STYLES[finalIndex].id);
        setIsSpinning(false);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: [FLOWER_STYLES[finalIndex].primary, FLOWER_STYLES[finalIndex].secondary]
        });
      }
    }, 100);
  };

  const currentStyle = FLOWER_STYLES[displayIndex];

  return (
    <div className="flex flex-col items-center gap-4 p-5 bg-[var(--sidebar)] rounded-2xl border border-[var(--border)] shadow-sm">
      <div className="text-[10px] font-black opacity-60 uppercase tracking-widest">Flower Style</div>
      
      <div className="flex items-center gap-2 bg-black p-1.5 rounded-lg shadow-inner">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStyle.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="w-10 h-10 bg-white flex items-center justify-center text-xl rounded shadow-sm"
          >
            🌸
          </motion.div>
        </AnimatePresence>
        <div className="w-10 h-10 bg-white flex items-center justify-center text-xl rounded shadow-sm">🌹</div>
        <div className="w-10 h-10 bg-white flex items-center justify-center text-xl rounded shadow-sm">🌻</div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className="px-6 py-2 bg-[var(--card)] border border-[var(--border)] text-[var(--accent)] rounded-full text-xs font-black shadow-sm hover:bg-[var(--accent)] hover:text-white transition-all active:scale-95 disabled:opacity-50 uppercase"
      >
        {isSpinning ? 'Spinning...' : 'Jackpot!'}
      </button>
    </div>
  );
};
