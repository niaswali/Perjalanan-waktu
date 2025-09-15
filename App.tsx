import React, { useState, useEffect, useCallback } from 'react';
import { StatusBar } from './components/StatusBar';
import { StoryDisplay } from './components/StoryDisplay';
import { ChoiceButtons } from './components/ChoiceButtons';
import { Loader } from './components/Loader';
import { StartScreen } from './components/StartScreen';
import { InstructionsModal } from './components/InstructionsModal';
import { TimeTravelOverlay } from './components/TimeTravelOverlay';
import { getInitialStory, getNextStorySegment } from './services/geminiService';
import { Era, type StorySegment, type Choice } from './types';

type GameState = 'menu' | 'playing';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [story, setStory] = useState<StorySegment | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isChoosing, setIsChoosing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showInstructions, setShowInstructions] = useState<boolean>(false);
  const [isTimeTraveling, setIsTimeTraveling] = useState<boolean>(false);
  const [timeTravelData, setTimeTravelData] = useState<{ era: Era, year: number } | null>(null);

  const startGame = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const initialStory = await getInitialStory();
      setStory(initialStory);
    } catch (err) {
      console.error("Failed to start game:", err);
      setError("Gagal memuat mesin waktu. Silakan coba lagi nanti.");
    } finally {
      setIsLoading(false);
      setIsChoosing(false);
    }
  }, []);

  const handleStartGame = () => {
    setGameState('playing');
    startGame();
  };

  const handleGoBackToMenu = () => {
    setGameState('menu');
    setStory(null);
    setIsLoading(false);
    setIsChoosing(false);
    setError(null);
  };

  const handleChoose = useCallback(async (choice: Choice) => {
    if (!story || isLoading) return;

    try {
      setIsLoading(true);
      setIsChoosing(false);
      setError(null);
      const nextStory = await getNextStorySegment(story, choice);

      const isTimeJump = nextStory.era !== story.era;

      if (isTimeJump) {
        setTimeTravelData({ era: nextStory.era, year: nextStory.year });
        setIsTimeTraveling(true);
        
        setTimeout(() => {
          setStory(nextStory);
          setIsTimeTraveling(false);
          setTimeTravelData(null);
          setIsLoading(false);
        }, 2500);
      } else {
        setStory(nextStory);
        setIsLoading(false);
      }

    } catch (err) {
      console.error("Failed to get next story segment:", err);
      setError("Aliran waktu terganggu. Coba buat pilihan lain atau mulai ulang.");
      setIsLoading(false);
    }
  }, [story, isLoading]);

  const onStoryFinished = () => {
    setIsChoosing(true);
  };
  
  const currentEra = story?.era || Era.PRESENT;
  const currentYear = story?.year || 2025;
  const paradoxLevel = story?.paradoxLevel || 0;
  
  const getBackgroundColor = () => {
    switch(currentEra) {
        case Era.PAST: return 'from-green-900/50 to-cyber-bg';
        case Era.PRESENT: return 'from-cyan-900/50 to-cyber-bg';
        case Era.FUTURE: return 'from-purple-900/50 to-cyber-bg';
        default: return 'from-gray-900/50 to-cyber-bg';
    }
  };

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-cyber-bg text-white font-mono bg-gradient-to-b from-gray-900/50 to-cyber-bg">
        <StartScreen onStart={handleStartGame} onShowInstructions={() => setShowInstructions(true)} />
        {showInstructions && <InstructionsModal onClose={() => setShowInstructions(false)} />}
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-cyber-bg text-white font-mono bg-gradient-to-b ${getBackgroundColor()} transition-colors duration-1000`}>
      {isTimeTraveling && timeTravelData && (
        <TimeTravelOverlay targetEra={timeTravelData.era} targetYear={timeTravelData.year} />
      )}
      <header>
        <StatusBar currentEra={currentEra} currentYear={currentYear} paradoxLevel={paradoxLevel} onExit={handleGoBackToMenu} />
      </header>
      <main className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-cyber-primary/70 border-2 border-cyber-accent/50 rounded-md shadow-lg backdrop-blur-md">
            {error && <div className="p-4 text-red-500 bg-red-900/50 border border-red-500 rounded-md">{error}</div>}

            {story && !isLoading && (
              <StoryDisplay text={story.narrative} onFinished={onStoryFinished} />
            )}

            {isLoading && !isTimeTraveling && <Loader />}

            {story && !isLoading && isChoosing && paradoxLevel < 8 && (
              <ChoiceButtons
                choices={story.choices}
                onChoose={handleChoose}
                isDisabled={isLoading}
                currentEra={story.era}
              />
            )}

            {paradoxLevel >= 8 && !isLoading && (
                <div className="p-6 text-center">
                    <p className="text-2xl text-red-500 font-bold animate-pulse">PARADOKS TOTAL TERCAPAI</p>
                    <p className="text-gray-400 mt-2">Realitas telah hancur karena tindakan Anda.</p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="mt-6 px-6 py-2 bg-red-600 hover:bg-red-700 border border-red-400 rounded-md transition-all"
                    >
                        Mulai Ulang Realitas
                    </button>
                </div>
            )}
        </div>
      </main>
      <footer className="text-center p-4 text-gray-600 text-sm">
        created by niaswali
      </footer>
    </div>
  );
};

export default App;