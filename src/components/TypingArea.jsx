import React from 'react';

function TypingArea({ passageText, typedText, time, wpm, accuracy, status, setStatus }) {
  const isIdle = status === 'idle';

  return (
    <div className="w-full max-w-4xl bg-neutral-800 rounded-2xl p-8 relative shadow-2xl">
      {/* Stats Header */}
      <div className="flex justify-between items-center mb-8 bg-neutral-900 rounded-xl p-4">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-neutral-500 text-sm font-semibold uppercase tracking-wider">WPM</span>
            <span className="text-neutral-0 text-3xl font-bold">{wpm}</span>
          </div>
          <div className="flex flex-col border-l border-neutral-800 pl-6">
            <span className="text-neutral-500 text-sm font-semibold uppercase tracking-wider">Accuracy</span>
            <span className="text-neutral-0 text-3xl font-bold">{accuracy}%</span>
          </div>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-neutral-500 text-sm font-semibold uppercase tracking-wider">Time Left</span>
          <span className="text-blue-400 text-3xl font-bold">{time}s</span>
        </div>
      </div>

      {/* Typing Passage Area */}
      <div className="relative cursor-text min-h-[120px]">
        <div className="text-2xl leading-relaxed font-medium tracking-wide break-words">
          {passageText.split('').map((char, index) => {
            let colorClass = 'text-neutral-400'; // Default (untyped)
            let decorationClass = '';

            if (index < typedText.length) {
              if (typedText[index] === char) {
                colorClass = 'text-green-500'; // Correct
              } else {
                colorClass = 'text-red-500'; // Incorrect
                decorationClass = 'underline decoration-2 underline-offset-4';
              }
            }

            const isCursor = index === typedText.length && status !== 'idle';

            return (
              <span 
                key={index} 
                className={`${colorClass} ${decorationClass} ${isCursor ? 'border-l-2 border-blue-400 -ml-[1px] animate-pulse' : ''}`}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Start Overlay */}
        {isIdle && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-800/90 backdrop-blur-sm rounded-xl z-10">
            <button 
              onClick={() => setStatus('playing')}
              className="bg-blue-600 text-neutral-0 font-bold text-xl px-10 py-4 rounded-full hover:bg-blue-400 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Typing Test
            </button>
            <p className="text-neutral-500 mt-4 font-medium italic">Or just start typing anywhere</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TypingArea;
