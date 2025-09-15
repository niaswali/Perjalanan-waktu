import React from 'react';

interface StartScreenProps {
  onStart: () => void;
  onShowInstructions: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, onShowInstructions }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-5xl md:text-7xl font-bold text-neon-cyan mb-4 animate-pulse" style={{ textShadow: '0 0 10px #00f6ff, 0 0 20px #00f6ff' }}>
        Fractured Timeline
      </h1>
      <p className="max-w-2xl text-gray-400 mb-8 text-lg" style={{ fontFamily: 'sans-serif' }}>
        Anda adalah Nias Arga, seorang penjelajah waktu yang dihantui oleh tragedi. Pada tahun 2005, sebuah ledakan laboratorium misterius merenggut keluarga Anda. Kini, dengan alat penjelajah waktu di pergelangan tangan, Anda punya satu kesempatan: kembali, temukan penyebabnya, dan ubah takdir tanpa menghancurkan realitas.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onStart}
          className="px-8 py-4 bg-cyber-accent text-white font-bold rounded-md border-2 border-neon-magenta hover:bg-neon-magenta hover:shadow-neon-magenta focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg focus:ring-neon-magenta transition-all duration-300 text-xl"
        >
          MULAI PETUALANGAN
        </button>
        <button
          onClick={onShowInstructions}
          className="px-6 py-3 bg-cyber-primary text-neon-cyan font-semibold rounded-md border-2 border-cyber-accent hover:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg focus:ring-neon-cyan transition-all duration-300"
        >
          Cara Bermain
        </button>
      </div>
       <footer className="absolute bottom-4 text-center p-4 text-gray-600 text-sm">
        created by niaswali
      </footer>
    </div>
  );
};