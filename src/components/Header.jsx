import React from 'react';

function Header({ personalBest }) {
  return (
    <header className="flex justify-between items-center w-full max-w-4xl mb-8">
      <div className="logo">
        <img src="/assets/images/logo-small.svg" alt="Typing Speed Test" className="md:hidden" />
        <img src="/assets/images/logo-large.svg" alt="Typing Speed Test" className="hidden md:block" />
      </div>
      <div className="personal-best bg-neutral-800 px-4 py-2 rounded-lg flex items-center gap-2">
        <img src="/assets/images/icon-personal-best.svg" alt="Personal Best" />
        <span className="text-neutral-400">Personal best: <span className="text-neutral-0 font-bold">{personalBest}</span> WPM</span>
      </div>
    </header>
  );
}

export default Header;
