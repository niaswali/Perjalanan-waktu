import React from 'react';
import { ClockIcon } from './icons/ClockIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface InstructionsModalProps {
  onClose: () => void;
}

export const InstructionsModal: React.FC<InstructionsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-cyber-primary border-2 border-cyber-accent/80 rounded-lg shadow-lg max-w-2xl w-full text-white transform animate-slide-up">
        <div className="p-6 border-b border-cyber-secondary">
          <h2 className="text-3xl font-bold text-neon-cyan">Cara Bermain</h2>
          <p className="text-gray-400 mt-1" style={{fontFamily: 'sans-serif'}}>Panduan singkat untuk menavigasi aliran waktu.</p>
        </div>
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto" style={{fontFamily: 'sans-serif'}}>
          <div>
            <h3 className="text-xl font-semibold text-neon-lime mb-2">Tujuan Anda</h3>
            <p className="text-gray-300">
              Tujuan Anda adalah menggunakan ChronoBrace untuk kembali ke masa lalu dan mengungkap kebenaran di balik ledakan laboratorium tahun 2005 yang menewaskan keluarga Anda. Cegah tragedi itu terjadi, tetapi berhati-hatilah—setiap perubahan, sekecil apa pun, dapat menciptakan paradoks berbahaya yang mengancam seluruh alur waktu.
            </p>
          </div>
          <div className="flex items-start space-x-4">
            <ClockIcon className="w-8 h-8 text-neon-cyan mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-neon-cyan mb-2">Perjalanan Waktu & Era</h3>
              <p className="text-gray-300">
                Anda dapat melompat ke <span className="font-bold text-neon-lime">MASA LALU</span>, tetap di <span className="font-bold text-neon-cyan">MASA KINI</span>, atau menjelajahi <span className="font-bold text-neon-magenta">MASA DEPAN</span>. Perhatikan ikon jam pada pilihan untuk melihat apakah itu akan memicu lompatan waktu.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <SparklesIcon className="w-8 h-8 text-yellow-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">Tingkat Paradoks</h3>
              <p className="text-gray-300">
                Ini adalah ukuran seberapa 'kacau' alur waktu. Skalanya 0-8. Pilihan yang berisiko atau mengubah peristiwa penting akan menaikkannya. Jika mencapai <span className="font-bold text-red-500">8</span>, realitas akan runtuh dan permainan berakhir.
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-neon-magenta mb-2">Membuat Pilihan</h3>
            <p className="text-gray-300">
              Anda akan disajikan dengan dua pilihan di setiap segmen cerita. Baca baik-baik narasi dan ringkasan konsekuensi sebelum memutuskan. Tidak ada jalan untuk kembali.
            </p>
          </div>
        </div>
        <div className="p-4 bg-cyber-secondary/50 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-cyber-accent text-white font-bold rounded-md border-2 border-neon-magenta hover:bg-neon-magenta hover:shadow-neon-magenta focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg focus:ring-neon-magenta transition-all duration-300"
          >
            MENGERTI
          </button>
        </div>
      </div>
    </div>
  );
};