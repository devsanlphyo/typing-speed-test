import React, { useState } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import TypingArea from './components/TypingArea';
import ResultsModal from './components/ResultsModal';

function App() {
  const [showResults, setShowResults] = useState(false); // Placeholder state

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-400 font-sans flex flex-col items-center py-12 px-4">
      <Header />
      <Controls />
      <TypingArea />
      
      {showResults && <ResultsModal />}
    </div>
  );
}

export default App;
