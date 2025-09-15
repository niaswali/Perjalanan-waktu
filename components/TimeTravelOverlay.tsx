import React from 'react';
import { Era } from '../types';

interface TimeTravelOverlayProps {
  targetEra: Era;
  targetYear: number;
}

const eraDetails: { [key in Era]: { color: string; shadow: string } } = {
  [Era.PAST]: { color: 'text-neon-lime', shadow: 'shadow-neon-lime' },
  [Era.PRESENT]: { color: 'text-neon-cyan', shadow: 'shadow-neon-cyan' },
  [Era.FUTURE]: { color: 'text-neon-magenta', shadow: 'shadow-neon-magenta' },
};

export const TimeTravelOverlay: React.FC<TimeTravelOverlayProps> = ({ targetEra, targetYear }) => {
    const details = eraDetails[targetEra];

    return (
        <div className="fixed inset-0 bg-cyber-bg z-50 flex items-center justify-center overflow-hidden animate-warp-bg">
            {/* Background Grid */}
            <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-50">
                {[...Array(100)].map((_, i) => (
                    <div key={i} className="border border-neon-cyan/10"></div>
                ))}
            </div>
            
            {/* Warp Tunnels */}
            <div className="absolute w-[200vw] h-[200vw] rounded-full border-t-4 border-neon-cyan animate-warp-tunnel-1"></div>
            <div className="absolute w-[150vw] h-[150vw] rounded-full border-t-4 border-neon-magenta animate-warp-tunnel-2"></div>
            <div className="absolute w-[100vw] h-[100vw] rounded-full border-t-4 border-neon-lime animate-warp-tunnel-3"></div>
            
            {/* Destination Info */}
            <div className="relative z-10 text-center animate-warp-text">
                <p className="text-xl md:text-2xl text-gray-400 mb-2">LOMPATAN WAKTU DIPRAKARSAI</p>
                <h2 className={`text-5xl md:text-8xl font-bold ${details.color}`} style={{ textShadow: `0 0 15px var(--tw-shadow-color)` }}>
                    {targetEra}
                </h2>
                <p className={`text-3xl md:text-5xl font-bold ${details.color} mt-2`}>
                    {targetYear}
                </p>
            </div>
        </div>
    );
};