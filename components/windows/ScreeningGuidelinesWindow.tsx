'use client';

import React, { useState } from 'react';

export default function ScreeningGuidelinesWindow() {
  const [currentUrl] = useState('https://rect.repair/movie-theater/index.html');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleExternal = () => {
    window.open(currentUrl, '_blank');
  };

  return (
    <div className='h-full bg-white text-black flex flex-col'>
      <div className='window-browser-toolbar'>
        <button
          onClick={handleRefresh}
          className='retro-button'
          title='Refresh'
          type='button'
        >
          <img
            src='/images/icons/refresh.png'
            alt='Refresh'
            className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`}
          />
        </button>

        <div className='window-browser-url'>
          <span>{currentUrl}</span>
        </div>

        <button
          type='button'
          onClick={handleExternal}
          className='retro-button'
          title='Open in new tab'
        >
          <img
            src='/images/icons/external.png'
            alt='External'
            className='w-3 h-3'
          />
        </button>
      </div>

      <div className='flex-1 relative'>
        <iframe
          src={currentUrl}
          className='w-full h-full border-0'
          title='arg: a second investigation into the "screening guidelines"'
          onLoad={() => setIsLoading(false)}
        />
      </div>
    </div>
  );
}
