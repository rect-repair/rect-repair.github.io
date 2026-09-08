'use client';

import React, { useEffect, useState } from 'react';
import { WindowProvider, useWindow } from '@/contexts/WindowContext';
import Window from '@/components/Window';
import DesktopIcon from '@/components/DesktopIcon';
import Menubar from '@/components/Menubar';
import EventsWindow from '@/components/windows/EventsWindow';
import ArchiveWindow from '@/components/windows/ArchiveWindow';
import GamesWindow from '@/components/windows/GamesWindow';
import ShopWindow from '@/components/windows/ShopWindow';
import ContactWindow from '@/components/windows/ContactWindow';
import KyotoWindow from '@/components/windows/KyotoWindow';
import AboutWindow from '@/components/windows/AboutWindow';
import AlternativeRealityWindow from '@/components/windows/AlternativeRealityWindow';
import CedarOSWindow from '@/components/windows/CedarOSWindow';
import TradingWindow from '@/components/windows/TradingWindow';
import HtmlDayWindow from '@/components/windows/HtmlDayWindow';
import FoundMediaWindow from '@/components/windows/FoundMediaWindow';
import MentionsWindow from '@/components/windows/MentionsWindow';
import EncounterWindow from '@/components/windows/EncounterWindow';
import ScreeningGuidelinesWindow from '@/components/windows/ScreeningGuidelinesWindow';

interface DesktopIconDef {
  id: string;
  label: string;
  iconSrc: string;
  iconAlt: string;
  openPath: string;
  isNew?: boolean;
}

interface DesktopSection {
  id: string;
  title: string;
  icons: DesktopIconDef[];
}

/** Temporarily hide friends (games) icon and window; set to true to restore. */
const FRIENDS_UI_ENABLED = false;
/** Temporarily hide shop icon/window until content is ready; set to true to restore. */
const SHOP_UI_ENABLED = false;

const desktopSections: DesktopSection[] = [
  {
    id: 'hi',
    title: '♪(*^^)o∀*∀o(^^*)♪',
    icons: [
      {
        id: 'about',
        label: 'about',
        iconSrc: '/images/icons/logo4.png',
        iconAlt: 'About',
        openPath: 'about',
      },
      {
        id: 'contact',
        label: 'socials',
        iconSrc: '/images/icons/contact.png',
        iconAlt: 'Socials',
        openPath: 'contact',
      },
      {
        id: 'shop',
        label: 'shop',
        iconSrc: '/images/icons/shop.png',
        iconAlt: 'Shop',
        openPath: 'shop',
      },
      {
        id: 'mentions',
        label: 'mentions',
        iconSrc: '/images/icons/report.png',
        iconAlt: 'Mentions',
        openPath: 'mentions',
      },
      {
        id: 'archive',
        label: 'tearoom meetup archive',
        iconSrc: '/images/icons/archive.png',
        iconAlt: 'Archive',
        openPath: 'archive',
      },
    ],
  },
  {
    id: '2026',
    title: '2026',
    icons: [
      {
        id: 'screening-guidelines',
        label: 'screening guidelines',
        iconSrc: '/images/icons/cinema.png',
        iconAlt: 'arg: a second investigation into the "screening guidelines"',
        openPath: 'screening-guidelines',
        isNew: true,
      },
      {
        id: 'html-2026',
        label: 'html day 2026',
        iconSrc: '/images/icons/html.png',
        iconAlt: 'HTML DAY 2026 shanghai',
        openPath: 'html-2026',
        isNew: true,
      },
      {
        id: 'found-media',
        label: 'found media vj battle',
        iconSrc: '/images/icons/vj-battle.png',
        iconAlt: 'Found Media VJ Battle Royale',
        openPath: 'found-media',
        isNew: true,
      },
      {
        id: 'happy-trading-post',
        label: 'happy trading post',
        iconSrc: '/images/icons/happytrading.png',
        iconAlt: 'happy trading post',
        openPath: 'happy-trading-post',
      },
      {
        id: 'alternative-reality',
        label: '[[alternate reality]]: week!',
        iconSrc: '/images/icons/arg.png',
        iconAlt: '[[alternate reality]]: WEEK!',
        openPath: 'alternative-reality',
      },
    ],
  },
  {
    id: '2025',
    title: '2025',
    icons: [
      {
        id: 'cedar-os',
        label: 'cedar-os',
        iconSrc: '/images/icons/cedar.png',
        iconAlt: 'CEDAR-OS',
        openPath: 'cedar-os',
      },
      {
        id: 'kyoto',
        label: 'kyoto',
        iconSrc: '/images/icons/kyoto.png',
        iconAlt: 'Kyoto',
        openPath: 'kyoto',
      },
      {
        id: 'shanghai-encounter',
        label: 'shanghai encounter 1.0 + 2.0',
        iconSrc: '/images/icons/encounter.png',
        iconAlt: 'Shanghai Encounter 1.0 + 2.0',
        openPath: 'shanghai-encounter',
      },
    ],
  },
];

function DesktopContent() {
  const { windows, openWindow } = useWindow();
  const [vw, setVw] = useState(0);

  useEffect(() => {
    const update = () => {
      setVw(window.innerWidth);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handleOpenWindow = (windowType: string) => {
    if (windowType === 'games' && !FRIENDS_UI_ENABLED) {
      return;
    }
    if (windowType === 'shop' && !SHOP_UI_ENABLED) {
      return;
    }

    const existingWindow = windows.find((w) => w.id === windowType);
    if (existingWindow) {
      return; // Window already open
    }

    const windowConfigs = {
      events: {
        id: 'events',
        title: 'Events Calendar',
        x: 100,
        y: 100,
        width: 800,
        height: 600,
        isVisible: true,
      },
      archive: {
        id: 'archive',
        title: 'Archive',
        x: 200,
        y: 150,
        width: 800,
        height: 600,
        isVisible: true,
      },
      games: {
        id: 'games',
        title: 'friends',
        x: 150,
        y: 250,
        width: 600,
        height: 500,
        isVisible: true,
      },
      shop: {
        id: 'shop',
        title: 'Consumerism',
        x: 400,
        y: 100,
        width: 500,
        height: 400,
        isVisible: true,
      },
      contact: {
        id: 'contact',
        title: 'socials',
        x: 200,
        y: 150,
        width: 500,
        height: 400,
        isVisible: true,
      },
      kyoto: {
        id: 'kyoto',
        title: '《京都存在维修计划》/Reality Restoration Project: Kyoto',
        x: 300,
        y: 200,
        width: 800,
        height: 600,
        isVisible: true,
      },
      about: {
        id: 'about',
        title: 'About',
        x: 250,
        y: 150,
        width: 600,
        height: 500,
        isVisible: true,
      },
      mentions: {
        id: 'mentions',
        title: 'mentions',
        x: 280,
        y: 140,
        width: 640,
        height: 480,
        isVisible: true,
      },
      'alternative-reality': {
        id: 'alternative-reality',
        title: '[[alternate reality]]: WEEK!',
        x: 200,
        y: 150,
        width: 900,
        height: 700,
        isVisible: true,
      },
      'cedar-os': {
        id: 'cedar-os',
        title: 'CEDAR-OS',
        x: 600,
        y: 120,
        width: 900,
        height: 700,
        isVisible: true,
      },
      'happy-trading-post': {
        id: 'happy-trading-post',
        title: 'happy trading post!',
        x: 1050,
        y: 180,
        width: 500,
        height: 800,
        isVisible: true,
      },
      'html-2026': {
        id: 'html-2026',
        title: 'HTML DAY 2026 shanghai',
        x: 350,
        y: 160,
        width: 900,
        height: 700,
        isVisible: true,
      },
      'found-media': {
        id: 'found-media',
        title: 'FOUND MEDIA VJ BATTLE ROYALE',
        x: 250,
        y: 120,
        width: 1280,
        height: 860,
        isVisible: true,
      },
      'shanghai-encounter': {
        id: 'shanghai-encounter',
        title: 'shanghai encounter 1.0 + 2.0',
        x: 320,
        y: 160,
        width: 560,
        height: 420,
        isVisible: true,
      },
      'screening-guidelines': {
        id: 'screening-guidelines',
        title: 'arg: a second investigation into the "screening guidelines"',
        x: 220,
        y: 130,
        width: 620,
        height: 420,
        isVisible: true,
      },
    };

    openWindow(windowConfigs[windowType as keyof typeof windowConfigs]);
  };

  const openIcon = (icon: DesktopIconDef) => {
    if (icon.openPath.startsWith('http')) {
      window.open(icon.openPath, '_blank');
    } else {
      handleOpenWindow(icon.openPath);
    }
  };

  const visibleSections = desktopSections
    .map((section) => ({
      ...section,
      icons: section.icons.filter((icon) => {
        if (!FRIENDS_UI_ENABLED && icon.id === 'games') return false;
        if (!SHOP_UI_ENABLED && icon.id === 'shop') return false;
        return true;
      }),
    }))
    .filter((section) => section.icons.length > 0);

  // Initial desktop layout: centered section block; icons start here then can be dragged
  const TITLE_COL_W = 48;
  const ICON_BOX_W = 140;
  const COL_PITCH = 156;
  const ROW_PITCH = 200;
  const maxIconsInRow = Math.max(
    ...visibleSections.map((section) => section.icons.length),
    1
  );
  const contentW = TITLE_COL_W + (maxIconsInRow - 1) * COL_PITCH + ICON_BOX_W;
  const ready = vw > 0;
  const PAD_X = ready ? Math.max(24, Math.round((vw - contentW) / 2)) : 48;
  // Keep the block horizontally centered, but pin it toward the top
  const PAD_Y = 40;

  const positionedIcons = visibleSections.flatMap((section, sectionIndex) =>
    section.icons.map((icon, iconIndex) => ({
      ...icon,
      x: PAD_X + TITLE_COL_W + iconIndex * COL_PITCH,
      y: PAD_Y + sectionIndex * ROW_PITCH,
      sectionIndex,
      iconIndex,
    }))
  );

  let mobileIconIndex = 0;

  return (
    <div className='h-screen w-screen relative overflow-hidden'>
      <Menubar />

      {/* Mobile — sectioned flow layout */}
      <div className='absolute left-0 right-0 bottom-0 top-[28px] overflow-auto md:hidden'>
        <div className='desktop-sections'>
          {visibleSections.map((section) => (
            <section key={section.id} className='desktop-section'>
              <h2 className='desktop-section-title'>{section.title}</h2>
              <div className='desktop-section-icons'>
                {section.icons.map((icon) => {
                  mobileIconIndex += 1;
                  return (
                    <DesktopIcon
                      key={icon.id}
                      id={icon.id}
                      label={icon.label}
                      index={mobileIconIndex}
                      isNew={icon.isNew}
                      staticLayout
                      icon={
                        <img
                          src={icon.iconSrc}
                          alt={icon.iconAlt}
                          className='w-24 h-24'
                        />
                      }
                      onClick={() => openIcon(icon)}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Desktop — section order as initial positions; icons are draggable */}
      <div className='absolute left-0 right-0 bottom-0 top-[28px] hidden md:block'>
        {ready &&
          visibleSections.map((section, sectionIndex) => (
            <h2
              key={section.id}
              className='desktop-section-title desktop-section-title--absolute'
              style={{
                left: PAD_X,
                top: PAD_Y + sectionIndex * ROW_PITCH + 8,
              }}
            >
              {section.title}
            </h2>
          ))}
        {ready &&
          positionedIcons.map((icon, i) => (
            <DesktopIcon
              key={icon.id}
              id={icon.id}
              label={icon.label}
              index={i + 1}
              isNew={icon.isNew}
              x={icon.x}
              y={icon.y}
              icon={
                <img
                  src={icon.iconSrc}
                  alt={icon.iconAlt}
                  className='w-24 h-24'
                />
              }
              onClick={() => openIcon(icon)}
            />
          ))}
      </div>

      {/* Windows */}
      {windows.map((window) => (
        <Window
          key={window.id}
          id={window.id}
          title={window.title}
          initialX={window.x}
          initialY={window.y}
          initialWidth={window.width}
          initialHeight={window.height}
        >
          {window.id === 'events' && <EventsWindow />}
          {window.id === 'archive' && <ArchiveWindow />}
          {FRIENDS_UI_ENABLED && window.id === 'games' && <GamesWindow />}
          {SHOP_UI_ENABLED && window.id === 'shop' && <ShopWindow />}
          {window.id === 'contact' && <ContactWindow />}
          {window.id === 'kyoto' && <KyotoWindow />}
          {window.id === 'about' && <AboutWindow />}
          {window.id === 'mentions' && <MentionsWindow />}
          {window.id === 'alternative-reality' && <AlternativeRealityWindow />}
          {window.id === 'cedar-os' && <CedarOSWindow />}
          {window.id === 'happy-trading-post' && <TradingWindow />}
          {window.id === 'html-2026' && <HtmlDayWindow />}
          {window.id === 'found-media' && <FoundMediaWindow />}
          {window.id === 'shanghai-encounter' && <EncounterWindow />}
          {window.id === 'screening-guidelines' && <ScreeningGuidelinesWindow />}
        </Window>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <WindowProvider>
      <DesktopContent />
    </WindowProvider>
  );
}
