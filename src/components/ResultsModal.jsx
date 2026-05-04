import React from 'react';

function ResultsModal() {
  return (
    <div className="fixed inset-0 bg-neutral-900/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-neutral-800 rounded-2xl p-8 max-w-md w-full flex flex-col items-center">
        {/* Modal Header */}
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
          <img src="/assets/images/icon-completed.svg" alt="Completed" />
        </div>
        <h2 className="text-3xl font-bold text-neutral-0 mb-2">Test Complete!</h2>
        <p className="text-neutral-400 text-center mb-8">Solid run. Keep pushing to beat your high score.</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          <div className="bg-neutral-900 rounded-xl p-4 flex flex-col items-center justify-center">
            <span className="text-neutral-400 text-sm mb-1">WPM</span>
            <span className="text-neutral-0 text-3xl font-bold">0</span>
          </div>
          <div className="bg-neutral-900 rounded-xl p-4 flex flex-col items-center justify-center">
            <span className="text-neutral-400 text-sm mb-1">Accuracy</span>
            <span className="text-neutral-0 text-3xl font-bold">100%</span>
          </div>
          <div className="bg-neutral-900 rounded-xl p-4 flex flex-col items-center justify-center col-span-2">
            <span className="text-neutral-400 text-sm mb-1">Characters (Correct/Incorrect)</span>
            <div className="flex gap-2 text-xl font-bold">
              <span className="text-green-500">0</span>
              <span className="text-neutral-500">/</span>
              <span className="text-red-500">0</span>
            </div>
          </div>
        </div>

        {/* Go Again Button */}
        <button className="w-full bg-neutral-0 text-neutral-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-neutral-400 transition-colors">
          <img src="/assets/images/icon-restart.svg" alt="Restart" className="w-5 h-5" />
          Go Again
        </button>
      </div>
    </div>
  );
}

export default ResultsModal;
