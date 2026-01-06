
import React from 'react';
import { motion } from 'framer-motion';

export const Logo: React.FC<{ className?: string; showText?: boolean }> = ({ className = 'h-10', showText = true }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.div 
        className="relative flex items-center justify-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* The Stylized 'A' Icon reconstructed with precision */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-12 h-12 drop-shadow-[0_0_12px_rgba(207,32,46,0.4)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main body of the A */}
          <path 
            d="M44 10H56L82 90H64L60 72H36L32 90H14L44 10Z" 
            fill="#CF202E"
          />
          {/* Stylized slanted crossbar that creates the 'cut' effect */}
          <path 
            d="M34 68L78 44V56L38 78L34 68Z" 
            fill="#CF202E"
          />
        </svg>
      </motion.div>
      
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center"
        >
          {/* Professional ALYZ Wordmark - ViewBox adjusted to end exactly at 'Z' (x=135) */}
          <svg height="28" viewBox="0 0 135 40" fill="#CF202E" xmlns="http://www.w3.org/2000/svg" className="mt-1">
            {/* A */}
            <path d="M12 5H22L32 35H22L20.5 29H10.5L9 35H0L12 5ZM19 23L15.5 12L12 23H19Z" />
            <path d="M10 20L32 14V19L11 25L10 20Z" />
            
            {/* L */}
            <path d="M38 5H47V28H62V35H38V5Z" />
            
            {/* Y */}
            <path d="M68 5H77L84 17L91 5H100L89 24V35H80V24L68 5Z" />
            
            {/* Z */}
            <path d="M105 5H130V12L115 27H130V35H105V28L120 13H105V5Z" />
          </svg>
          <span className="ml-1 font-light text-white text-2xl tracking-tighter self-center pt-1 select-none">Flow</span>
        </motion.div>
      )}
    </div>
  );
};
