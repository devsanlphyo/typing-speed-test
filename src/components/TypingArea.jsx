import React from 'react';

function TypingArea() {
  return (
    <div className="w-full max-w-4xl bg-neutral-800 rounded-2xl p-8 relative">
      {/* Stats Header */}
      <div className="flex justify-between items-center mb-8 bg-neutral-900 rounded-xl p-4">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-neutral-400 text-sm">WPM:</span>
            <span className="text-neutral-0 text-2xl font-bold">0</span>
          </div>
          <div className="flex flex-col">
            <span className="text-neutral-400 text-sm">Accuracy:</span>
            <span className="text-neutral-0 text-2xl font-bold">100%</span>
          </div>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-neutral-400 text-sm">Time:</span>
          <span className="text-neutral-0 text-2xl font-bold">60s</span>
        </div>
      </div>

      {/* Typing Passage Area */}
      <div className="relative cursor-text group" tabIndex={0}>
        <p className="text-2xl leading-relaxed text-neutral-400 font-medium">
          The sun rose over the quiet town. Birds sang in the trees as people woke up and started their day.
        </p>

        {/* Start Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-800/80 backdrop-blur-sm rounded-xl transition-opacity group-focus:opacity-0 group-focus:pointer-events-none">
          <button className="bg-blue-600 text-neutral-0 font-bold text-xl px-8 py-3 rounded-full hover:bg-blue-400 transition-colors">
            Start Typing Test
          </button>
          <p className="text-neutral-400 mt-4">Or click the text and start typing</p>
        </div>
      </div>
    </div>
  );
}

export default TypingArea;
