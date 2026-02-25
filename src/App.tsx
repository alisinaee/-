import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const decorativeTexts = [
  { text: "ALI SINAEE • ALI SINAEE • ALI SINAEE • ALI SINAEE • ", size: "small", dir: "right", duration: 40 },
  { text: "FLUTTER DEVELOPER — FLUTTER DEVELOPER — FLUTTER DEVELOPER — ", size: "large", dir: "left", duration: 35 },
  { text: "SENIOR MOBILE ENGINEER • SENIOR MOBILE ENGINEER • SENIOR MOBILE ENGINEER • ", size: "small", dir: "right", duration: 55 },
  { text: "ARCHITECTURE • ARCHITECTURE • ARCHITECTURE • ", size: "large", dir: "left", duration: 30 },
  { text: "TEHRAN BASED • REMOTE WORLDWIDE • TEHRAN BASED • REMOTE WORLDWIDE • ", size: "small", dir: "right", duration: 25 },
  { text: "USER EXPERIENCE — USER EXPERIENCE — USER EXPERIENCE — ", size: "large", dir: "left", duration: 45 },
  { text: "PORTFOLIO MMXXIV • PORTFOLIO MMXXIV • PORTFOLIO MMXXIV • ", size: "small", dir: "right", duration: 40 },
  { text: "CREATIVE CODING • CREATIVE CODING • CREATIVE CODING • ", size: "large", dir: "left", duration: 35 },
  { text: "AVAILABLE FOR HIRE • AVAILABLE FOR HIRE • AVAILABLE FOR HIRE • ", size: "small", dir: "right", duration: 55 },
  { text: "DART EXPERT — DART EXPERT — DART EXPERT — ", size: "large", dir: "left", duration: 30 },
  { text: "GITHUB/ALISINAEE • GITHUB/ALISINAEE • GITHUB/ALISINAEE • ", size: "small", dir: "right", duration: 25 },
  { text: "MINIMALIST DESIGN • MINIMALIST DESIGN • MINIMALIST DESIGN • ", size: "large", dir: "left", duration: 45 },
  { text: "STAY CURIOUS • STAY CURIOUS • STAY CURIOUS • STAY CURIOUS • ", size: "small", dir: "right", duration: 40 },
  { text: "CRAFTING APPS — CRAFTING APPS — CRAFTING APPS — ", size: "large", dir: "left", duration: 35 },
  { text: "SCROLL TO EXPLORE • SCROLL TO EXPLORE • SCROLL TO EXPLORE • ", size: "small", dir: "right", duration: 55 },
];

const menuItems = [
  { type: "menu", text: "WORK", italic: true },
  { type: "menu", text: "EXPERIENCE", italic: false },
  { type: "menu", text: "SKILLS", italic: true },
  { type: "menu", text: "BLOG", italic: false },
  { type: "menu", text: "CONTACT", italic: true },
];

const TOTAL_ROWS = 100;
const MENU_START_INDEX = Math.floor(TOTAL_ROWS / 2) - 2;

const combinedRows = Array.from({ length: TOTAL_ROWS }).map((_, i) => {
  const isMenu = i >= MENU_START_INDEX && i < MENU_START_INDEX + 5;
  const menuIndex = i - MENU_START_INDEX;
  
  const landingTemplate = decorativeTexts[i % decorativeTexts.length];
  
  let menuContent;
  if (isMenu) {
    menuContent = menuItems[menuIndex];
  } else {
    // decorative menu row
    // opacity based on distance from menu
    const dist = isMenu ? 0 : Math.min(Math.abs(i - MENU_START_INDEX), Math.abs(i - (MENU_START_INDEX + 4)));
    const opacity = Math.max(0.02, 0.15 - dist * 0.01);
    menuContent = { type: "decorative", text: landingTemplate.text, opacity };
  }

  return {
    id: i,
    landing: landingTemplate,
    menu: menuContent,
    landingHeight: landingTemplate.size === 'small' ? '8vh' : '11vh',
    menuHeight: isMenu ? '16vh' : '2.5vh',
  };
});

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative w-full h-[100dvh] bg-black text-white font-serif overflow-hidden select-none">
      {/* Menu Toggle Button */}
      <div className="fixed top-8 right-8 z-50">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-14 h-14 bg-black rounded-full flex items-center justify-center border border-white/30 shadow-[0_0_30px_rgba(0,0,0,1)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          {isMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Background Texture */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.12] mix-blend-overlay z-40"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 flex flex-col items-center justify-center w-[300vw] pointer-events-auto" 
          style={{ 
            transform: 'translate(-50%, -50%) rotate(-30deg)', 
          }}
        >
          {combinedRows.map((row) => (
            <motion.div
              key={row.id}
              className="flex items-center overflow-hidden relative w-full border-b flex-shrink-0"
              animate={{
                height: isMenuOpen ? row.menuHeight : row.landingHeight,
                borderColor: isMenuOpen ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)',
                backgroundColor: isMenuOpen && row.menu.type === 'menu' ? '#000' : 'transparent',
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Landing Content */}
              <motion.div
                className="absolute inset-0 flex items-center"
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
                transition={{ duration: 0.4 }}
                style={{ pointerEvents: isMenuOpen ? 'none' : 'auto' }}
              >
                <motion.div
                  className="flex whitespace-nowrap min-w-full"
                  animate={{
                    x: row.landing.dir === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
                  }}
                  transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: row.landing.duration * 10,
                  }}
                >
                  <span className={`font-black uppercase leading-none ${row.landing.size === 'small' ? 'text-[3vh] tracking-[0.4em] px-8' : 'text-[7vh] tracking-[0.1em] px-10'}`}>
                    {row.landing.text.repeat(40)}
                  </span>
                </motion.div>
              </motion.div>

              {/* Menu Content */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ opacity: isMenuOpen ? 1 : 0 }}
                transition={{ duration: 0.4, delay: isMenuOpen ? 0.2 : 0 }}
                style={{ pointerEvents: isMenuOpen ? 'auto' : 'none' }}
              >
                {row.menu.type === 'menu' ? (
                  <div className="w-full h-full flex items-center justify-center relative cursor-pointer group hover:bg-white/5 transition-colors duration-500">
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -skew-x-12 opacity-15 blur-[4px] font-black uppercase tracking-[0.15em] leading-none text-[11vh] ${row.menu.italic ? 'italic' : ''}`}>
                      {row.menu.text}
                    </div>
                    <div className="w-full h-full flex items-center justify-center relative z-10">
                      <span className={`font-black uppercase tracking-[0.15em] leading-none text-[11vh] transition-transform duration-500 group-hover:scale-110 ${row.menu.italic ? 'italic' : ''}`}>
                        {row.menu.text}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex whitespace-nowrap text-[1.5vh] font-black uppercase tracking-[0.15em] leading-none" style={{ opacity: row.menu.opacity }}>
                    {row.menu.text.repeat(40)}
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
