import React from 'react';

function Controls() {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 w-full max-w-4xl justify-center">
      {/* Difficulty Control */}
      <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-lg">
        <span className="text-neutral-400 font-semibold px-2">Difficulty:</span>
        <div className="flex bg-neutral-900 rounded-md p-1">
          <button className="px-4 py-1 rounded bg-neutral-800 text-neutral-0">Easy</button>
          <button className="px-4 py-1 rounded text-neutral-400 hover:text-neutral-0 transition-colors">Medium</button>
          <button className="px-4 py-1 rounded text-neutral-400 hover:text-neutral-0 transition-colors">Hard</button>
        </div>
      </div>

      {/* Mode Control */}
      <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-lg">
        <span className="text-neutral-400 font-semibold px-2">Mode:</span>
        <div className="flex bg-neutral-900 rounded-md p-1">
          <button className="px-4 py-1 rounded bg-neutral-800 text-neutral-0">Timed (60s)</button>
          <button className="px-4 py-1 rounded text-neutral-400 hover:text-neutral-0 transition-colors">Passage</button>
        </div>
      </div>
    </div>
  );
}

export default Controls;
