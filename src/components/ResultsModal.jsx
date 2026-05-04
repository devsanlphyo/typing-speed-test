import React from 'react';

function ResultsModal({ wpm, accuracy, correctCount, incorrectCount, isNewPb, isFirstTest, restart }) {
  let title = "Test Complete!";
  let message = "Solid run. Keep pushing to beat your high score.";
  let icon = "/assets/images/icon-completed.svg";

  if (isFirstTest) {
    title = "Baseline Established!";
    message = "Your initial personal best has been set. Time to smash it!";
    icon = "/assets/images/icon-personal-best.svg";
  } else if (isNewPb) {
    title = "High Score Smashed!";
    message = "Incredible typing! You've set a new personal record.";
    icon = "/assets/images/icon-new-pb.svg";
  }

  return (
    <div className="fixed inset-0 bg-neutral-900/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className={`bg-neutral-800 rounded-3xl p-10 max-w-lg w-full flex flex-col items-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-neutral-700`}>
        
        {isNewPb && (
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <img src="/assets/images/pattern-confetti.svg" alt="" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Modal Header */}
        <div className={`w-20 h-20 ${isNewPb ? 'bg-yellow-400' : 'bg-blue-600'} rounded-full flex items-center justify-center mb-6 shadow-lg z-10`}>
          <img src={icon} alt="" className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-bold text-neutral-0 mb-3 z-10 text-center tracking-tight">{title}</h2>
        <p className="text-neutral-400 text-center mb-10 z-10 text-lg leading-relaxed">{message}</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 w-full mb-10 z-10">
          <div className="bg-neutral-900 rounded-2xl p-6 flex flex-col items-center justify-center border border-neutral-800">
            <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2">WPM</span>
            <span className="text-neutral-0 text-4xl font-black">{wpm}</span>
          </div>
          <div className="bg-neutral-900 rounded-2xl p-6 flex flex-col items-center justify-center border border-neutral-800">
            <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2">Accuracy</span>
            <span className="text-neutral-0 text-4xl font-black">{accuracy}%</span>
          </div>
          <div className="bg-neutral-900 rounded-2xl p-6 flex flex-col items-center justify-center col-span-2 border border-neutral-800">
            <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2">Characters</span>
            <div className="flex gap-4 text-2xl font-black">
              <div className="flex flex-col items-center">
                <span className="text-green-500">{correctCount}</span>
                <span className="text-[10px] text-neutral-600 uppercase">Correct</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-red-500">{incorrectCount}</span>
                <span className="text-[10px] text-neutral-600 uppercase">Incorrect</span>
              </div>
            </div>
          </div>
        </div>

        {/* Go Again Button */}
        <button 
          onClick={restart}
          className="w-full bg-neutral-0 text-neutral-900 font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-400 hover:text-neutral-0 transition-all transform hover:scale-[1.02] shadow-xl z-10 text-xl"
        >
          <img src="/assets/images/icon-restart.svg" alt="" className="w-6 h-6" />
          Go Again
        </button>
      </div>
    </div>
  );
}

export default ResultsModal;
