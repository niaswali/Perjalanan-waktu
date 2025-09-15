import React from 'react';
import { Era } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface StatusBarProps {
  currentEra: Era;
  currentYear: number;
  paradoxLevel: number;
  onExit: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ currentEra, currentYear, paradoxLevel, onExit }) => {
  const eraColor =
    currentEra === Era.PAST ? 'text-neon-lime' :
    currentEra === Era.PRESENT ? 'text-neon-cyan' : 'text-neon-magenta';
  
  const paradoxColor = 
    paradoxLevel < 3 ? 'text-neon-lime' :
    paradoxLevel < 6 ? 'text-yellow-400' : 'text-red-500';

  return (
    <div className="w-full bg-cyber-primary/50 backdrop-blur-sm border-b-2 border-cyber-accent/50 p-3 md:p-4 flex flex-wrap justify-between items-center shadow-lg sticky top-0 z-10 gap-2">
      {/* Status Group */}
      <div className="flex items-center gap-4 md:gap-8">
          {/* Era Info */}
          <div className="flex items-center space-x-2 md:space-x-3">
              <ClockIcon className={`w-7 h-7 md:w-8 md:h-8 ${eraColor} animate-pulse`} />
              <div>
                  <p className="text-xs md:text-sm text-gray-400 uppercase">Era / Tahun</p>
                  <p className={`text-lg md:text-2xl font-bold ${eraColor}`}>{currentEra} / {currentYear}</p>
              </div>
          </div>
          {/* Paradox Info */}
          <div className="flex items-center space-x-2 md:space-x-3">
              <SparklesIcon className={`w-7 h-7 md:w-8 md:h-8 ${paradoxColor} ${paradoxLevel > 4 ? 'animate-bounce' : ''}`} />
              <div>
                  <p className="text-xs md:text-sm text-gray-400 uppercase">Paradoks</p>
                  <p className={`text-lg md:text-2xl font-bold ${paradoxColor}`}>{paradoxLevel}</p>
              </div>
          </div>
      </div>

      {/* Exit Button */}
      <button
        onClick={onExit}
        aria-label="Berhenti bermain dan kembali ke menu utama"
        className="px-3 py-1.5 md:px-4 md:py-2 bg-cyber-secondary text-neon-magenta font-semibold rounded-md border border-cyber-accent hover:border-neon-magenta hover:bg-cyber-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg focus:ring-neon-magenta transition-all duration-300 text-xs md:text-sm"
      >
        Kembali ke Menu
      </button>
    </div>
  );
};
