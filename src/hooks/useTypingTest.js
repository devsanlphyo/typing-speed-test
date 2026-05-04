import { useState, useEffect, useCallback, useMemo } from 'react';
import passData from '../data/data.json';

export function useTypingTest() {
  const [difficulty, setDifficulty] = useState('easy');
  const [mode, setMode] = useState('timed'); // 'timed' or 'passage'
  const [status, setStatus] = useState('idle'); // 'idle', 'playing', 'finished'
  
  const [passageText, setPassageText] = useState('');
  const [typedText, setTypedText] = useState('');
  const [totalErrorsMade, setTotalErrorsMade] = useState(0);
  
  const [time, setTime] = useState(0);
  const [personalBest, setPersonalBest] = useState(
    parseInt(localStorage.getItem('typing_pb') || '0', 10)
  );

  const [isNewPb, setIsNewPb] = useState(false);
  const [isFirstTest, setIsFirstTest] = useState(!localStorage.getItem('typing_pb'));

  // Select a new passage
  const loadPassage = useCallback(() => {
    const pool = passData[difficulty];
    if (pool && pool.length > 0) {
      const random = pool[Math.floor(Math.random() * pool.length)];
      setPassageText(random.text);
    }
  }, [difficulty]);

  useEffect(() => {
    if (status === 'idle') {
      loadPassage();
      setTime(mode === 'timed' ? 60 : 0);
      setTypedText('');
      setTotalErrorsMade(0);
    }
  }, [difficulty, mode, status, loadPassage]);

  // Timer logic
  useEffect(() => {
    let interval;
    if (status === 'playing') {
      interval = setInterval(() => {
        setTime(prev => {
          if (mode === 'timed') {
            if (prev <= 1) {
              setStatus('finished');
              return 0;
            }
            return prev - 1;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status, mode]);

  // WPM & Accuracy Calculations
  const { correctCount, incorrectCount } = useMemo(() => {
    let correctCount = 0;
    let incorrectCount = 0;
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === passageText[i]) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    }
    return { correctCount, incorrectCount };
  }, [typedText, passageText]);

  const wpm = useMemo(() => {
    const elapsedSeconds = mode === 'timed' ? (60 - time) : time;
    if (elapsedSeconds === 0) return 0;
    const minutes = elapsedSeconds / 60;
    const words = typedText.length / 5;
    return Math.round(words / minutes);
  }, [typedText.length, time, mode]);

  const accuracy = useMemo(() => {
    const totalAttempts = typedText.length + (totalErrorsMade - incorrectCount);
    if (totalAttempts === 0) return 100;
    return Math.max(0, Math.round(((totalAttempts - totalErrorsMade) / totalAttempts) * 100));
  }, [totalErrorsMade, typedText.length, incorrectCount]);

  // Finish logic and PB saving
  useEffect(() => {
    if (status === 'finished') {
      const currentPb = parseInt(localStorage.getItem('typing_pb') || '0', 10);
      if (wpm > currentPb) {
        localStorage.setItem('typing_pb', wpm.toString());
        setPersonalBest(wpm);
        setIsNewPb(true);
      } else {
        setIsNewPb(false);
      }
    }
  }, [status, wpm]);

  // Key Handler
  const handleKeyDown = useCallback((e) => {
    if (status === 'finished') return;

    // Prevent default for scrolling keys and backspace
    if (e.key === ' ' || e.key === 'Backspace' || e.key === 'Tab') {
      e.preventDefault();
    }
    
    // Start game on first keypress
    if (status === 'idle' && e.key.length === 1) {
      setStatus('playing');
    }

    if (e.key === 'Backspace') {
      setTypedText(prev => prev.slice(0, -1));
    } else if (e.key.length === 1) {
      // Don't allow typing beyond passage length
      setTypedText(prev => {
        if (prev.length < passageText.length) {
          const isError = e.key !== passageText[prev.length];
          if (isError) {
            setTotalErrorsMade(err => err + 1);
          }
          const newText = prev + e.key;
          
          // Auto finish passage mode
          if (mode === 'passage' && newText.length === passageText.length) {
            setStatus('finished');
          }
          
          return newText;
        }
        return prev;
      });
    }
  }, [status, mode, passageText, setStatus, setTypedText, setTotalErrorsMade]);

  const restart = () => {
    setStatus('idle');
    setIsNewPb(false);
    setIsFirstTest(false);
  };

  return {
    difficulty, setDifficulty,
    mode, setMode,
    status, setStatus,
    passageText, typedText,
    time,
    wpm, accuracy,
    correctCount, incorrectCount,
    personalBest, isNewPb, isFirstTest,
    handleKeyDown, restart
  };
}
