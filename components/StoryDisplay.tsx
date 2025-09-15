
import React, { useState, useEffect } from 'react';

interface StoryDisplayProps {
  text: string;
  onFinished: () => void;
}

export const StoryDisplay: React.FC<StoryDisplayProps> = ({ text, onFinished }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsSkipped(false);
    let i = 0;
    
    if (!text) {
      onFinished();
      return;
    }

    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        onFinished();
      }
    }, 25); // Faster typing speed

    return () => clearInterval(typingInterval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  useEffect(() => {
     if(isSkipped) {
        setDisplayedText(text);
     }
  }, [isSkipped, text]);


  const handleSkip = () => {
    setIsSkipped(true);
    setDisplayedText(text);
    onFinished();
  };

  return (
    <div className="text-gray-300 text-lg md:text-xl leading-relaxed font-sans font-normal tracking-wider p-6 min-h-[150px] relative" onClick={handleSkip} style={{fontFamily: 'sans-serif'}}>
      <p>{displayedText}<span className="animate-ping">_</span></p>
      {displayedText.length < text.length && 
        <div className="absolute bottom-2 right-2 text-xs text-gray-500 animate-pulse">Klik untuk lewati...</div>
      }
    </div>
  );
};
