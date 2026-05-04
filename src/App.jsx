import React, { useEffect } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import TypingArea from './components/TypingArea';
import ResultsModal from './components/ResultsModal';
import { useTypingTest } from './hooks/useTypingTest';

function App() {
  const {
    difficulty, setDifficulty,
    mode, setMode,
    status, setStatus,
    passageText, typedText,
    time,
    wpm, accuracy,
    correctCount, incorrectCount,
    personalBest, isNewPb, isFirstTest,
    handleKeyDown, restart
  } = useTypingTest();

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div 
      className="min-h-screen bg-neutral-900 text-neutral-400 font-sans flex flex-col items-center py-12 px-4 outline-none"
    >
      <Header personalBest={personalBest} />
      <Controls 
        difficulty={difficulty} 
        setDifficulty={setDifficulty} 
        mode={mode} 
        setMode={setMode} 
        status={status}
      />
      <TypingArea 
        passageText={passageText}
        typedText={typedText}
        time={time}
        wpm={wpm}
        accuracy={accuracy}
        status={status}
        setStatus={setStatus}
      />
      
      {status === 'finished' && (
        <ResultsModal 
          wpm={wpm}
          accuracy={accuracy}
          correctCount={correctCount}
          incorrectCount={incorrectCount}
          isNewPb={isNewPb}
          isFirstTest={isFirstTest}
          restart={restart}
        />
      )}
    </div>
  );
}

export default App;
