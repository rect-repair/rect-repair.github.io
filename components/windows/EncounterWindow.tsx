'use client';

import React from 'react';

const editions = [
  {
    name: 'Shanghai Encounter 2.0',
    href: 'https://fusion.en.cx/GameDetails.aspx?gid=80564',
  },
  {
    name: 'Shanghai Encounter 1.0',
    href: 'https://fusion.en.cx/GameDetails.aspx?gid=79151',
  },
];

export default function EncounterWindow() {
  return (
    <div className='h-full bg-[#f0f0f0] text-black overflow-auto px-6 pt-6 pb-10 space-y-5 text-base leading-relaxed'>
      <p>
        Shanghai Encounter 1.0 & 2.0 is an outdoor urban quest we re-designed and ran in
        Shanghai, it is a night-time mix of treasure hunt, chase, and puzzle-solving
        we learned from{' '}
        <a
          href='https://www.instagram.com/departamentgier/'
          className='text-[#ff0004] hover:underline'
          target='_blank'
          rel='noopener noreferrer'
        >
          @departamentgier
        </a> based of the original game by <a
          href='https://en.wikipedia.org/wiki/Encounter_(game)'
          className='text-[#ff0004] hover:underline'
          target='_blank'
          rel='noopener noreferrer'
        >
          Encounter (game)
        </a>
        . Over about three hours, teams navigate the city after dark on subway,
        ferry, and shared bikes, solving puzzles along a scenic route.
      </p>
      <p>
        We first designed and ran Encounter 1.0 in December 2024 for about 40 players, then
        made a new version with new routes and puzzles with Encounter 2.0 in July 2025 with also about 60 players. The records and results of the run are documneted below:
      </p>

      <ul className='list-disc pl-5 space-y-3'>
        {editions.map((edition) => (
          <li key={edition.href}>
            <a
              href={edition.href}
              className='text-[#ff0004] hover:underline'
              target='_blank'
              rel='noopener noreferrer'
            >
              {edition.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
