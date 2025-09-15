
import React from 'react';

export const Loader: React.FC = () => {
  const messages = [
    "Mengkalibrasi ulang ChronoBrace...",
    "Menganalisis jalur temporal...",
    "Merajut lini masa baru...",
    "Menghitung efek kupu-kupu...",
    "Menghindari badai paradoks...",
    "Mengakses Catatan Akashic...",
  ];
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-4">
      <div className="relative w-24 h-24">
        <div className="absolute border-2 border-neon-cyan rounded-full h-24 w-24 animate-spin"></div>
        <div className="absolute border-2 border-neon-magenta rounded-full h-16 w-16 top-4 left-4 animate-spin" style={{animationDirection: 'reverse'}}></div>
        <div className="absolute bg-neon-cyan rounded-full h-4 w-4 top-10 left-10 shadow-neon-cyan animate-pulse"></div>
      </div>
      <p className="text-neon-cyan text-lg animate-pulse">{message}</p>
    </div>
  );
};
