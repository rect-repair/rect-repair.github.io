'use client';

import React from 'react';

const mentions = [
  {
    year: '2026',
    title: '4 Communities, 1 Question: What Still Brings Us Together?',
    outlet: 'DAZED CHINA',
    href: 'https://www.instagram.com/p/DclJ5MEnZyv/?img_index=1',
  },
  {
    year: '2026',
    title: 'EP19 修四边形的真实游戏 · Case',
    outlet: '播客：诗梳风',
    href: 'https://podcasts.apple.com/us/podcast/ep19-%E4%BF%AE%E5%9B%9B%E8%BE%B9%E5%BD%A2%E7%9A%84%E7%9C%9F%E5%AE%9E%E6%B8%B8%E6%88%8F-case/id1870811470?i=1000769919759&l=zh-Hant-TW',
  },
  {
    year: '2026',
    title:
      'Shanghai’s Internet Diggers Turned a Nightclub Into a Found-Footage Battle Royale',
    outlet: 'RADII',
    href: 'https://radii.co/article/shanghais-internet-turned-nightclub-into-found-footage-battle-royale',
  },
  {
    year: '2025',
    title: 'You’ve Never Played an IRL Game Quite Like Theirs',
    outlet: 'RADII',
    href: 'https://radii.co/article/rect-repair-experimental-games-shanghai',
  },
  {
    year: '2025',
    title: 'The Collective Reclaiming China’s Cities Through Games',
    outlet: 'The World of Chinese',
    href: 'https://www.theworldofchinese.com/2026/01/shanghai-collective-urban-games-rect-repair/',
  },
  {
    year: '2025',
    title: 'Play it again!',
    outlet: 'Another man Magazine',
    href: 'https://mp.weixin.qq.com/s/ZL4Mefrk8Psw-Tz6NZd9-Q?scene=1',
  },
];

export default function MentionsWindow() {
  return (
    <div className='h-full bg-[#f0f0f0] text-black overflow-auto px-6 pt-6 pb-10'>
      <ul className='list-disc pl-5 space-y-4 text-base leading-relaxed'>
        {mentions.map((item) => (
          <li key={`${item.year}-${item.title}`}>
            <em>{item.year}</em>{' '}
            {item.href ? (
              <a
                href={item.href}
                className='text-[#ff0004] hover:underline'
                target='_blank'
                rel='noopener noreferrer'
              >
                [{item.title}]
              </a>
            ) : (
              <span>[{item.title}]</span>
            )}
            , {item.outlet}
          </li>
        ))}
      </ul>
    </div>
  );
}
