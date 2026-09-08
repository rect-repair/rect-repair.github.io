'use client';

import React from 'react';

const socials = [
  {
    name: 'Email',
    href: 'mailto:rectanglerepair@gmail.com',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/rect_repair/',
  },
  {
    name: 'Wechat',
    href: 'https://mp.weixin.qq.com/s/rb_z1VrImr9Y8xuC-Lcqlg',
  },
  {
    name: 'Red Note',
    href: 'https://www.xiaohongshu.com/user/profile/5f32378b0000000001007d1f',
  },
];

export default function ContactWindow() {
  return (
    <div className='h-full bg-[#f0f0f0] text-black overflow-auto px-6 pt-6 pb-10'>
      <ul className='list-disc pl-5 space-y-4 text-base leading-relaxed'>
        {socials.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className='text-[#ff0004] hover:underline'
              target='_blank'
              rel='noopener noreferrer'
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
