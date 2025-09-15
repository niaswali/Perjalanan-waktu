import React from 'react';
// FIX: Import 'Era' as a value for runtime access, and 'Choice' as a type.
import { type Choice, Era } from '../types';
import { ClockIcon } from './icons/ClockIcon';

interface ChoiceButtonsProps {
  choices: Choice[];
  onChoose: (choice: Choice) => void;
  isDisabled: boolean;
  currentEra: Era;
}

export const ChoiceButtons: React.FC<ChoiceButtonsProps> = ({ choices, onChoose, isDisabled, currentEra }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
      {choices.map((choice, index) => {
        const isTimeTravel = choice.targetEra !== undefined && choice.targetEra !== currentEra;
        
        const targetEraColor = 
            choice.targetEra === Era.PAST ? 'text-neon-lime' :
            choice.targetEra === Era.PRESENT ? 'text-neon-cyan' :
            choice.targetEra === Era.FUTURE ? 'text-neon-magenta' : 
            'text-neon-cyan'; // Fallback for undefined

        return (
          <button
            key={index}
            onClick={() => onChoose(choice)}
            disabled={isDisabled}
            className="
              text-left p-4 bg-cyber-primary border-2 border-cyber-accent/70 rounded-md
              hover:bg-cyber-accent hover:border-neon-cyan hover:shadow-neon-cyan
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg focus:ring-neon-cyan
              transition-all duration-300 ease-in-out
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-cyber-primary disabled:hover:shadow-none
              group relative
            "
          >
            {isTimeTravel && (
              <div className="absolute top-2 right-2 flex items-center space-x-1 opacity-70 group-hover:opacity-100 transition-opacity">
                <ClockIcon className={`w-5 h-5 ${targetEraColor}`} />
                <span className={`text-xs font-bold ${targetEraColor}`}>{choice.targetEra}</span>
              </div>
            )}
            <p className={`text-lg ${isTimeTravel ? targetEraColor : 'text-neon-cyan'} font-bold`}>{choice.text}</p>
            <p className="text-sm text-gray-400 mt-1" style={{fontFamily: 'sans-serif'}}>{choice.consequenceSummary}</p>
          </button>
        );
      })}
    </div>
  );
};
