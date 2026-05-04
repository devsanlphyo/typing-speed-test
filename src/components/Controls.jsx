import React from 'react';

function Controls({ difficulty, setDifficulty, mode, setMode, status }) {
  const isPlaying = status === 'playing';

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 w-full max-w-4xl justify-center">
      {/* Difficulty Control */}
      <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-lg">
        <span className="text-neutral-400 font-semibold px-2">Difficulty:</span>
        <div className="flex bg-neutral-900 rounded-md p-1">
          {['easy', 'medium', 'hard'].map((level) => (
            <button
              key={level}
              disabled={isPlaying}
              onClick={() => setDifficulty(level)}
              className={`px-4 py-1 rounded capitalize transition-colors ${
                difficulty === level 
                  ? 'bg-neutral-800 text-neutral-0' 
                  : 'text-neutral-400 hover:text-neutral-0 disabled:hover:text-neutral-400'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Control */}
      <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-lg">
        <span className="text-neutral-400 font-semibold px-2">Mode:</span>
        <div className="flex bg-neutral-900 rounded-md p-1">
          <button
            disabled={isPlaying}
            onClick={() => setMode('timed')}
            className={`px-4 py-1 rounded transition-colors ${
              mode === 'timed' 
                ? 'bg-neutral-800 text-neutral-0' 
                : 'text-neutral-400 hover:text-neutral-0 disabled:hover:text-neutral-400'
            }`}
          >
            Timed (60s)
          </button>
          <button
            disabled={isPlaying}
            onClick={() => setMode('passage')}
            className={`px-4 py-1 rounded transition-colors ${
              mode === 'passage' 
                ? 'bg-neutral-800 text-neutral-0' 
                : 'text-neutral-400 hover:text-neutral-0 disabled:hover:text-neutral-400'
            }`}
          >
            Passage
          </button>
        </div>
      </div>
    </div>
  );
}

export default Controls;
