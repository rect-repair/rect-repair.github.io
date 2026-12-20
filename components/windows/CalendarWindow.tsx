'use client';

import React, { useState } from 'react';

type LangBlock = {
  title: string;
  description?: string;
};

type CalendarEvent = {
  id: string;
  /** YYYY.MM.DD or a truthful partial date when the exact day is unverified */
  date: string;
  en: LangBlock & { location: string };
  zh: LangBlock;
  href?: string;
  poster?: string;
  recaps?: string[];
};

/**
 * Logistics from 小红书 announcement posters + official event pages.
 * Instagram @rect_repair could not be scraped (login wall); cross-check
 * against posters / rect.repair / catalogue instead.
 */
const calendarEvents: CalendarEvent[] = [
  {
    id: 'winners-game',
    date: '2026.10.23–25',
    en: {
      location: 'Mañana · Haikou',
      title: 'The Winner’s Game',
      description:
        'Hundreds of players traded assets and formed alliances by the sea. The final coin values stayed secret until the market closed.',
    },
    zh: {
      title: '成功者游戏',
      description:
        '在小红书「明日公园」，数百名玩家在海边交易、结盟。直到休市，大家才知道手里的钱币值多少。',
    },
    href: 'https://www.xiaohongshu.com/explore/6adb1a30000000003301f0ba',
    poster: '/images/calendar/winners-game.jpg',
    recaps: ['/images/calendar/winners-game-1.jpg', '/images/calendar/winners-game-2.jpg'],
  },
  {
    id: 'screening-guidelines',
    date: '2026.09.12',
    en: {
      location: 'Lujiatan Theater · Beijing',
      title: 'A Second Investigation into the “Screening Guidelines”',
      description:
        'A special screening that turned ticket collection, audience instructions, and the cinema website into an ARG.',
    },
    zh: {
      title: '关于《观影须知》的二次调查',
      description:
        '一场把取票、观众须知和剧院网站共同变成 ARG 的特别放映。',
    },
    href: 'https://rect.repair/movie-theater/index.html',
    poster: '/images/calendar/screening.jpg',
  },
  {
    id: 'vibe-coding-musical-chairs',
    date: '2026.09.05',
    en: {
      location: 'Junto · Shanghai',
      title: 'Vibe Coding Musical Chairs',
      description:
        'A RADII × [[rect*]]repair × adidas Originals event where participants vibe-coded while competing in musical chairs.',
    },
    zh: {
      title: 'Vibe Coding 抢椅子大会',
      description:
        'RADII × 修四边形 × adidas Originals 合作活动，参与者一边 vibe coding，一边参加抢椅子比赛。',
    },
    href: 'https://radii.co/article/vibe-coding-china-youth-trend-radii-event',
    poster: '/images/calendar/vibe-coding-musical-chairs.jpg',
  },
  {
    id: 'niu-lai',
    date: '2026.08.16',
    en: {
      location: 'SFC · Shanghai',
      title: 'Niu Lai fan screening',
      description: 'A fan-organized screening of Niu Lai where attendees brought objects connected to “cow”.',
    },
    zh: {
      title: '《牛来》同好观影团',
      description: '一场《牛来》同好观影，参与者带来与“牛”有关的物品。',
    },
    href: 'https://www.xiaohongshu.com/user/profile/5f32378b0000000001007d1f',
    poster: '/images/calendar/niu-lai.jpg',
  },
  {
    id: 'html-2026',
    date: '2026.08.08',
    en: {
      location: 'Tianshan Park · Shanghai',
      title: 'HTML DAY 2026 shanghai',
      description:
        'A gathering for making small webpages together with beginner-friendly guidance and starter templates.',
    },
    zh: {
      title: 'HTML DAY 2026 shanghai',
      description:
        '一场一起制作小网页的聚会，并为新手提供教学和入门模板。',
    },
    href: 'https://rect.repair/html-2026/',
    poster: '/images/calendar/html-2026.jpg',
    recaps: ['/images/calendar/html-2026-recap.jpg'],
  },
  {
    id: 'bad-beat-lab',
    date: '2026.07.09',
    en: {
      location: 'Bad Beat Lab · Shanghai',
      title: 'Player 1 vs Player 2',
      description:
        'Real-time input from the game controller is fed into Touch Designer, dynamically altering the visuals on the game screen, with each button press simultaneously serving as a VJ element.',
    },
    zh: {
      title: 'Player 1 vs Player 2',
      description:
        '游戏手柄的实时输入进入touch designer，实时改变游戏画面上的效果，每个按键的输入内容也同时成为vj。',
    },
    poster: '/images/calendar/bad-beat-lab.png',
  },
  {
    id: 'happy-trading-run2',
    date: '2026.06.01',
    en: {
      location: 'mushanghai · Shanghai',
      title: 'happy trading post (run2)',
      description: 'The second run of a social trading game where players negotiate, bluff, and exchange tokens using incomplete market information.',
    },
    zh: {
      title: 'happy trading post（第二回）',
      description: '社交交易游戏第二回：玩家依据不完整的市场情报谈判、虚张声势并交换代币。',
    },
    href: 'https://rect.repair/happy-trading-post/',
  },
  {
    id: 'tea-room-8',
    date: '2026.05.30',
    en: {
      location: 'Cedar Land · Shanghai',
      title: 'tea room[8]: lightning talks',
    },
    zh: {
      title: '茶水间[8]: 圆桌极速版',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html',
    poster: '/images/calendar/tea-room-8.jpg',
  },
  {
    id: 'happy-trading-amaze',
    date: '2026.05.15',
    en: {
      location: 'Betonhalle Stage · Silent Green · Berlin',
      title: 'happy trading post @ A MAZE.',
      description:
        'A festival-wide social game where players exchanged tokens and secret information using incomplete market knowledge.',
    },
    zh: {
      title: 'happy trading post @ A MAZE.',
      description:
        '一场贯穿影展场地的社交交易游戏，玩家依据不完整的市场信息交换代币与秘密情报。',
    },
    href: 'https://rect.repair/happy-trading-post/',
    recaps: ['/images/calendar/amaze-border.jpg'],
  },
  {
    id: 'found-media',
    date: '2026.04.26',
    en: {
      location: 'UFO TERMINAL · Shanghai',
      title: 'FOUND VIDEO VJ BATTLE ROYALE',
      description:
        'A browser-only audiovisual battle in which VJs performed with public internet videos and the audience chose the winner.',
    },
    zh: {
      title: '既有媒介 / 互联网失传视频 VJ 大战',
      description:
        '仅用浏览器和公开互联网视频进行的视听对战，由现场观众投票决定胜者。',
    },
    href: 'https://rect.repair/found-media-vj-battle/',
    poster: '/images/calendar/vj-battle.jpg',
  },
  {
    id: 'alt-reality-play',
    date: '2026.03.28–29',
    en: {
      location: 'Shanghai · Remote',
      title: '[[alternative reality]]: PLAY!',
      description: 'A public play weekend for self-organized sessions of the real-world games created during the jam.',
    },
    zh: {
      title: '[[alternative reality]]: PLAY!',
      description: '公开游玩周末，由参与者自行组织并体验 jam 期间完成的现实世界游戏。',
    },
    href: 'https://rect.repair/alternative-reality/about.html',
    poster: '/images/calendar/alt-reality.jpg',
  },
  {
    id: 'alt-reality-jam',
    date: '2026.03.21–25',
    en: {
      location: 'Shanghai · Remote (itch / Discord)',
      title: '[[alternative reality]]: JAM!',
      description:
        'A game jam for creating playful experiences that mix game mechanics with the real world.',
    },
    zh: {
      title: '[[alternative reality]]: JAM!',
      description:
        '一场创作游戏机制与现实世界相结合之体验的 game jam。',
    },
    href: 'https://rect.repair/alternative-reality/about.html',
    poster: '/images/calendar/alt-reality.jpg',
  },
  {
    id: 'tea-room-7',
    date: '2026.02.08',
    en: {
      location: 'postpost · Beijing',
      title: 'tea room[7]: wip sharing & playtest *winter ver.*',
    },
    zh: {
      title: '茶水间[7]: 半成品分享游玩会 *冬夜版*',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html',
    poster: '/images/calendar/tea-room-7.jpg',
  },
  {
    id: 'pico8',
    date: '2025.11.23',
    en: {
      location: 'Wigwam · Shanghai',
      title: 'jiemianxia[3]: Fantasy Console / PICO-8',
      description:
        'A PICO-8 workshop combining coding, pixel art, chip music, and the creation of an endless runner.',
    },
    zh: {
      title: '界面下[3]: 幻想主机 / PICO-8',
      description:
        '一场结合编程、像素画、芯片音乐与无尽跑酷创作的 PICO-8 工作坊。',
    },
    href: 'https://rect-repair.github.io/pico8SignUp/',
    poster: '/images/calendar/pico8.jpg',
  },
  {
    id: 'tea-room-6',
    date: '2025.11.21',
    en: {
      location: 'Cedar Kitchen · Shanghai',
      title: 'tea room[6]: wip sharing & playtest',
    },
    zh: {
      title: '茶水间[6]: 半成品交流游玩会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间6tea-room6',
    poster: '/images/calendar/tea-room-6.png',
  },
  {
    id: 'html-parking',
    date: '2025.10.26',
    en: {
      location: 'Wigwam · Shanghai',
      title: 'jiemianxia[2]: HTML Parking Lot',
      description: 'An offline HTML co-working session for continuing unfinished webpages, writing together, and helping each other debug.',
    },
    zh: {
      title: '界面下[2]: HTML停车场',
      description: '一场把未完成网页带到线下继续制作并互相调试的 HTML co-working。',
    },
    href: 'https://rect-repair.github.io/jiemianxia/html_parking_lot/',
    poster: '/images/calendar/html-parking.jpg',
  },
  {
    id: 'tea-room-5',
    date: '2025.10.19',
    en: {
      location: 'Cedar Kitchen · Shanghai',
      title: 'tea room[5]: wip sharing & playtest',
    },
    zh: {
      title: '茶水间[5]: 半成品交流游玩会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间5tea-room5',
    poster: '/images/calendar/tea-room-5.jpg',
  },
  {
    id: 'game-portal',
    date: '2025.10.19',
    en: {
      location: "boshi's place / Cedar Kitchen · Shanghai",
      title: 'Shanghai ↔ New York GAME PORTAL',
      description:
        'A game swap with New York’s indie community connected through a live fax machine between Shanghai and New York.',
    },
    zh: {
      title: '上海 ↔ 纽约 游戏传送门',
      description: '一场与纽约独立游戏社群的游戏交换，通过实时传真机连接上海与纽约。',
    },
    href: 'https://rect.repair/cedar-os/',
  },
  {
    id: 'on-street-2',
    date: '2025.09.26',
    en: {
      location: 'FIRST Youth Film Center, Beijing',
      title: 'on the street[2]: FIRST International Film Festival',
      description: 'A menu of lightweight outdoor games staged around the festival site, turning passers-by and public space into play partners.',
    },
    zh: {
      title: '街面上[2]: FIRST青年电影中心',
      description: '在影展场地周边展开的一组轻量户外游戏，让路人和公共空间共同成为玩法的一部分。',
    },
    href: 'https://mp.weixin.qq.com/s/5RkqtzcWWvYntD__9ONUtQ',
    poster: '/images/calendar/on-street-2.png',
  },
  {
    id: 'computer-garden',
    date: '2025.09.21',
    en: {
      location: 'Wigwam · Shanghai',
      title: 'jiemianxia[1]: My Computer is a Garden',
      description:
        'A hands-on workshop using bash, folder-escape play, and the creation of a personal computer garden.',
    },
    zh: {
      title: '界面下[1]: 我的电脑是一座花园',
      description:
        '一场用终端与文件夹玩密室、反思数字习惯并在电脑里建造个人花园的工作坊。',
    },
    href: 'https://rect-repair.github.io/jiemianxia/computer-garden.html',
    poster: '/images/calendar/computer-garden.jpg',
  },
  {
    id: 'on-street-1',
    date: '2025.09.13',
    en: {
      location: 'Shanghai',
      title: 'on the street[1]: playing together outdoors',
      description: 'A collection of simple social and movement games designed for playing together in an open public space.',
    },
    zh: {
      title: '街面上[1]: 一起在外面玩游戏',
      description: '一组为开放公共空间共同游玩而设计的轻量社交与身体游戏。',
    },
    href: 'https://www.xiaohongshu.com/explore/68c2ea0a000000001c032653',
    poster: '/images/calendar/on-street-1.jpg',
  },
  {
    id: 'tea-room-4',
    date: '2025.09.13',
    en: {
      location: 'Xinhua Community Design Center · Shanghai',
      title: 'tea room[4]: wip sharing & playtest',
    },
    zh: {
      title: '茶水间[4]: 半成品交流游玩会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间4tea-room4',
    poster: '/images/calendar/tea-room-4.png',
  },
  {
    id: 'simulation-resort',
    date: '2025.08.23',
    en: {
      location: 'SYSTEM · Shanghai',
      title: '[Emotion Beach System] Simulation Resort',
      description:
        'A site-specific ARG where players followed branching clues, exchanged passwords, met fake security guards, and tried to escape a fictional resort.',
    },
    zh: {
      title: '《情绪海滩系统》模拟度假村',
      description:
        '一场场域特定 ARG，玩家追踪分支线索、交换暗号、与假保安 NPC 互动并尝试逃离虚构度假村。',
    },
    href: 'https://www.instagram.com/p/DOBKS9WEvn2/',
  },
  {
    id: 'tea-room-3',
    date: '2025.08.09',
    en: {
      location: 'Wigwam · Shanghai',
      title: 'tea room[3]: wip sharing & playtest',
    },
    zh: {
      title: '茶水间[3]: 半成品交流游玩会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间3tea-room3',
    poster: '/images/calendar/tea-room-3.png',
  },
  {
    id: 'html-2025',
    date: '2025.08.01',
    en: {
      location: 'Shanghai',
      title: 'jiemianxia[0]: HTML DAY 2025',
      description: 'A park gathering where participants wrote small hand-made webpages together as part of the international HTML Day.',
    },
    zh: {
      title: '界面下[0]: HTML DAY 2025',
      description: '国际 HTML Day 的上海场：参与者在公园里一起制作小型手写网页。',
    },
    href: 'https://html-energy-shanghai-2025.yufeng.place/',
  },
  {
    id: 'encounter-2',
    date: '2025.07.20',
    en: {
      location: 'Shanghai',
      title: 'Shanghai Encounter 2.0',
      description:
        'A citywide night quest combining the metro, ferry, shared bikes, urban exploration, and puzzles.',
    },
    zh: {
      title: 'Shanghai Encounter 2.0',
      description: '一场结合地铁、轮渡、共享单车、废墟探索和解谜的夜间城市任务。',
    },
    href: 'https://fusion.en.cx/GameDetails.aspx?gid=80564',
    poster: '/images/calendar/encounter-2.png',
  },
  {
    id: 'tea-room-2',
    date: '2025.07.04',
    en: {
      location: 'Cedar Kitchen · Shanghai',
      title: 'tea room[2]: lo-fi playtest + sharing',
    },
    zh: {
      title: '茶水间[2]: 半成品交流游玩会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间2tea-room2',
    poster: '/images/calendar/tea-room-2.png',
  },
  {
    id: 'box-jam',
    date: '2025.05',
    en: {
      location: 'Baixin Bookstore · Shanghai',
      title: 'Box Jam / Fake-book-box Jam',
      description:
        'A jam where hollow decorative books became creative constraints for objects, instructions, games, and improvised ideas.',
    },
    zh: {
      title: '假书盒 Box Jam',
      description:
        '一场以装饰假书盒为创作限制，把物件、指令、游戏和即兴想法装进书盒的 jam。',
    },
    href: 'https://mp.weixin.qq.com/s/oi1hawiXPbPqU7ozT_5Dow',
  },
  {
    id: 'rock-paper-scissors-run',
    date: '2025.05',
    en: {
      location: 'JIAZAZHI Press Spring Market · Ningbo',
      title: 'Rock–Paper–Scissors Run',
      description:
        'A large outdoor team game combining rock–paper–scissors with sprinting and tag, organized for JIAZAZHI Press’s spring book market.',
    },
    zh: {
      title: '石头剪刀布跑',
      description:
        '把石头剪刀布、短跑和追逐结合起来的大型户外团队游戏，在假杂志春季书市举办。',
    },
    href: 'https://www.theworldofchinese.com/2026/01/shanghai-collective-urban-games-rect-repair/',
  },
  {
    id: 'bitsy-jam',
    date: '2025.04.14',
    en: {
      location: 'Shanghai',
      title: 'Bitsy Micro Game Jam',
      description: 'A compact workshop-jam for making tiny narrative games with the accessible Bitsy editor.',
    },
    zh: {
      title: 'Bitsy 微游戏 Jam',
      description: '使用入门友好的 Bitsy 编辑器制作微型叙事游戏的工作坊式 jam。',
    },
    href: 'https://etherpad.p2pu.org/p/bitsy-jam-keep',
  },
  {
    id: 'tea-room-1',
    date: '2025.04.03',
    en: {
      location: 'Cedar Kitchen · Shanghai',
      title: 'tea room[1]: creator meetup',
    },
    zh: {
      title: '茶水间[1]: 创作者聚会',
    },
    href: 'https://rect.repair/tea-room/tea-room-archive.html#茶水间1tea-room1',
    poster: '/images/icons/archive.png',
  },
  {
    id: 'encounter-1',
    date: '2024.12.13',
    en: {
      location: 'Shanghai',
      title: 'Shanghai Encounter 1.0',
      description: 'A night-time city game sending players through Shanghai on a route of pursuit, checkpoints, and improvised alliances.',
    },
    zh: {
      title: 'Shanghai Encounter 1.0',
      description: '一场让玩家沿上海街道追逐、闯过检查点并临时结盟的夜间城市游戏。',
    },
    href: 'https://fusion.en.cx/GameDetails.aspx?gid=79151',
    poster: '/images/icons/encounter.png',
  },
  {
    id: 'club-with-no-entry',
    date: '2024.12.12',
    en: {
      location: 'SYSTEM · Shanghai',
      title: 'Club With No Entry 1.0',
      description:
        'An improv social game where players posed as riders, technicians, DJs, crew, and venue friends to find a way into the club.',
    },
    zh: {
      title: '没有门的俱乐部 1.0',
      description:
        '一场让玩家假扮骑手、技术人员、DJ、工作人员或场地方朋友并想办法进入俱乐部的即兴社交游戏。',
    },
    href: 'https://www.instagram.com/p/DGAGa4GSU_R/',
  },
  {
    id: 'dancefloor-assassination-2',
    date: '2024.12.06',
    en: {
      location: 'Cedar Kitchen · Shanghai',
      title: 'Dancefloor Assassination 2.0',
      description:
        'A dancefloor social-deduction game where players followed role-specific movements, found allies and enemies, and pursued assassination targets.',
    },
    zh: {
      title: '舞池刺杀 2.0',
      description:
        '一场结合舞蹈与推理的舞池社交游戏，玩家依照角色动作寻找盟友与敌人并执行刺杀目标。',
    },
    href: 'https://joannalyu.com/?project=dancefloor-assassination',
    poster: '/images/calendar/dancefloor-assassination.png',
  },
  {
    id: 'town-end-of-night',
    date: '2024.11.02',
    en: {
      location: 'Luxetown / A4 Art Museum · Chengdu',
      title: 'Run into the End of the Town Night',
      description:
        'A nighttime stealth game made with AnyMotion Picture that turned Luxetown and A4 Art Museum into a large live game.',
    },
    zh: {
      title: '冲进小镇黑夜尽头',
      description:
        '与屏果 AnyMotion Picture 合作的夜晚潜行游戏，把麓山小镇和 A4 美术馆变成大型实景游戏。',
    },
    href: 'https://mp.weixin.qq.com/s/c8mGWEjis5851Zq3qWa03A',
  },
  {
    id: 'the-climb-larp',
    date: '2024.10.12',
    en: {
      location: 'Rockbund Art Museum · Shanghai',
      title: 'The Climb LARP',
      description:
        'A live-action role-playing event held at Rockbund Art Museum.',
    },
    zh: {
      title: 'The Climb LARP',
      description:
        '在上海外滩美术馆举办的实景角色扮演活动。',
    },
    poster: '/images/calendar/the-climb-1.jpg',
    recaps: ['/images/calendar/the-climb-2.jpg'],
  },
  {
    id: 'journey-night-shanghai',
    date: '2024.10.07',
    en: {
      location: 'Xintiandi · Shanghai',
      title: 'Journey to the End of the Night: Shanghai',
      description:
        'A city chase adapted from Journey to the End of the Night where runners crossed checkpoints while avoiding chasers.',
    },
    zh: {
      title: '冲进黑夜尽头',
      description:
        '一场改编自 Journey to the End of the Night 的城市追逐赛，逃跑者依序通过检查点并躲避追捕。',
    },
    poster: '/images/calendar/journey-night-shanghai.jpg',
    recaps: [
      '/images/calendar/journey-night-shanghai-1.jpg',
      '/images/calendar/journey-night-shanghai-2.jpg',
    ],
  },
  {
    id: 'kyoto',
    date: '2024.10.02–07',
    en: {
      location: 'Kyoto · Japan',
      title: 'Reality Restoration Project: Kyoto',
      description:
        'A city-scale ARG that cast players as repair workers following USB files and physical clues across Kyoto.',
    },
    zh: {
      title: '《京都存在维修计划》',
      description: '一场让玩家扮演维修员并循着 USB 文件和实体线索穿行京都的城市尺度 ARG。',
    },
  },
  {
    id: 'ppt-improv',
    date: '2024.07.26',
    en: {
      location: 'Cedar Kitchen· Shanghai',
      title: 'PPT Bullshitting King',
      description:
        'An improv presentation game where participants drew unfamiliar slide decks at random and explained them on the spot.',
    },
    zh: {
      title: 'PPT瞎掰王',
      description:
        '一场让参与者随机抽取陌生 PPT 并当场把内容讲圆的即兴演讲游戏。',
    },
    poster: '/images/calendar/ppt-improv.png',
  },
];

type PreviewState = {
  src: string;
  label: string;
  x: number;
  y: number;
} | null;

function EventLang({
  lang,
  block,
  href,
}: {
  lang: 'en' | 'zh';
  block: LangBlock;
  href?: string;
}) {
  return (
    <div className={`calendar-lang calendar-lang-${lang}`}>
      {href ? (
        <a
          href={href}
          className='calendar-title'
          target='_blank'
          rel='noopener noreferrer'
        >
          {block.title}
        </a>
      ) : (
        <span className='calendar-title'>{block.title}</span>
      )}
      {block.description && (
        <p className='calendar-desc'>{block.description}</p>
      )}
    </div>
  );
}

export default function CalendarWindow() {
  const [preview, setPreview] = useState<PreviewState>(null);

  const showPreview = (el: HTMLElement, src: string, label: string) => {
    const rect = el.getBoundingClientRect();
    const previewWidth = 200;
    const previewHeight = 270;
    const pad = 8;
    let x = rect.right + pad;
    let y = rect.top;
    if (x + previewWidth > window.innerWidth - 12) {
      x = rect.left - previewWidth - pad;
    }
    if (y + previewHeight > window.innerHeight - 12) {
      y = window.innerHeight - previewHeight - 12;
    }
    setPreview({ src, label, x: Math.max(12, x), y: Math.max(12, y) });
  };

  return (
    <div className='calendar-window'>
      <div className='calendar-table'>
        <div className='calendar-header'>
          <div className='calendar-col-date'>date</div>
          <div className='calendar-col-location'>location</div>
          <div className='calendar-col-info'>
            <span>event (en)</span>
            <span>event (zh)</span>
          </div>
          <div className='calendar-col-media'>
            <span className='calendar-media-heading'>poster</span>
            <span className='calendar-media-heading'>recap</span>
          </div>
        </div>

        {calendarEvents.map((event, index) => {
          const recaps = event.recaps ?? [];
          const ledgerIndex = String(
            calendarEvents.length - index - 1
          ).padStart(2, '0');
          return (
            <div
              key={event.id}
              className='calendar-row'
              data-ledger-index={ledgerIndex}
            >
              <div className='calendar-col-date'>
                <span className='calendar-date'>{event.date}</span>
              </div>

              <div className='calendar-col-location'>{event.en.location}</div>

              <div className='calendar-col-info'>
                <EventLang lang='en' block={event.en} href={event.href} />
                <EventLang lang='zh' block={event.zh} href={event.href} />
              </div>

              <div className='calendar-col-media'>
                <div className='calendar-poster-cell'>
                  {event.poster && (
                    <div className='calendar-media-slot'>
                      <button
                        type='button'
                        className='calendar-thumb'
                        aria-label={`${event.en.title} poster`}
                        onMouseEnter={(e) =>
                          showPreview(e.currentTarget, event.poster!, '01')
                        }
                        onMouseLeave={() => setPreview(null)}
                        onFocus={(e) =>
                          showPreview(e.currentTarget, event.poster!, '01')
                        }
                        onBlur={() => setPreview(null)}
                      >
                        <img src={event.poster} alt='' />
                      </button>
                    </div>
                  )}
                </div>

                <div className='calendar-recap-cell'>
                  {recaps.length > 0 && (
                    <div className='calendar-recaps'>
                    {recaps.map((src, i) => {
                      const n = String(i + 2).padStart(2, '0');
                      return (
                        <div key={n} className='calendar-media-slot'>
                          <button
                            type='button'
                            className='calendar-thumb'
                            aria-label={`${event.en.title} recap ${n}`}
                            onMouseEnter={(e) =>
                              showPreview(e.currentTarget, src, n)
                            }
                            onMouseLeave={() => setPreview(null)}
                            onFocus={(e) =>
                              showPreview(e.currentTarget, src, n)
                            }
                            onBlur={() => setPreview(null)}
                          >
                            <img src={src} alt='' />
                          </button>
                        </div>
                      );
                    })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {preview && (
        <div
          className='calendar-preview'
          style={{ left: preview.x, top: preview.y }}
          aria-hidden
        >
          <img src={preview.src} alt='' />
          <span>{preview.label}</span>
        </div>
      )}
    </div>
  );
}
