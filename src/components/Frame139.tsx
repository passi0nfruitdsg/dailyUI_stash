import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplashScreen } from './screens/SplashScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { LogInScreen } from './screens/LogInScreen';
import { ConfirmationScreen } from './screens/ConfirmationScreen';
import {
  OnboardingScreen1,
  OnboardingScreen2,
  OnboardingScreen3,
} from './screens/OnboardingScreens';
import { GalleryView, GalleryCategory } from './GalleryView';

import avatar0 from '../assets/avatars/avatar_0.png';
import avatar1 from '../assets/avatars/avatar_1.png';
import avatar2 from '../assets/avatars/avatar_2.png';
import avatar3 from '../assets/avatars/avatar_3.png';
import avatar4 from '../assets/avatars/avatar_4.png';
import avatar5 from '../assets/avatars/avatar_5.png';
import avatar6 from '../assets/avatars/avatar_6.png';

export type ScreenId =
  | 'splash'
  | 'signup'
  | 'login'
  | 'confirmation'
  | 'onboarding-1'
  | 'onboarding-2'
  | 'onboarding-3';

interface Frame139Props {
  onOpenSimulator?: () => void;
  onOpenCanvas?: () => void;
}

const avatars = [
  { id: 'av0', src: avatar0, name: 'Elena', role: 'Product Lead', color: '#D58936' },
  { id: 'av1', src: avatar1, name: 'Maya', role: 'Art Director', color: '#E06A55' },
  { id: 'av2', src: avatar2, name: 'Marcus', role: 'Systems Architect', color: '#4A6F96' },
  { id: 'av3', src: avatar3, name: 'Sora', role: 'Motion Designer', color: '#3B6B78' },
  { id: 'av4', src: avatar4, name: 'Dante', role: 'Brand Strategist', color: '#C68B59' },
  { id: 'av5', src: avatar5, name: 'Leo', role: 'Staff Engineer', color: '#6A847B' },
  { id: 'av6', src: avatar6, name: 'Tariq', role: 'Design Engineer', color: '#BA4E32' },
];

export const Frame139: React.FC<Frame139Props> = ({
  onOpenSimulator: _onOpenSimulator,
  onOpenCanvas: _onOpenCanvas,
}) => {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const rawScreenParam = params?.get('screen');
  const rawViewParam = params?.get('view');
  const startsInGallery = rawViewParam === 'gallery' || rawScreenParam === 'gallery';
  const initialScreen: ScreenId =
    rawScreenParam === 'signup' ||
    rawScreenParam === 'login' ||
    rawScreenParam === 'confirmation' ||
    rawScreenParam === 'onboarding-1' ||
    rawScreenParam === 'onboarding-2' ||
    rawScreenParam === 'onboarding-3'
      ? rawScreenParam
      : 'splash';
  const initialTheme = (params?.get('theme') as 'light' | 'dark') || 'dark';

  const isOnboardingScreen = (s: ScreenId) =>
    s === 'onboarding-1' || s === 'onboarding-2' || s === 'onboarding-3';

  const [currentScreen, setCurrentScreen] = useState<ScreenId>(initialScreen);
  const [direction, setDirection] = useState<number>(1);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(initialTheme);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeNavGroup, setActiveNavGroup] = useState<'signup' | 'onboarding' | 'gallery'>(
    startsInGallery
      ? 'gallery'
      : isOnboardingScreen(initialScreen)
      ? 'onboarding'
      : 'signup'
  );
  const [onboarding3Skipped, setOnboarding3Skipped] = useState<boolean>(false);
  const [galleryInitialFilter, setGalleryInitialFilter] = useState<GalleryCategory>('All');
  const [hoveredAvatarIndex, setHoveredAvatarIndex] = useState<number | null>(null);
  const [selectedMobileAvatarIndex, setSelectedMobileAvatarIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const screenOrder: ScreenId[] = [
    'splash',
    'signup',
    'login',
    'confirmation',
    'onboarding-1',
    'onboarding-2',
    'onboarding-3',
  ];
  const currentIndex = screenOrder.indexOf(currentScreen);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      const next = screenOrder[currentIndex - 1];
      setDirection(-1);
      setOnboarding3Skipped(false);
      setCurrentScreen(next);
      setActiveNavGroup(isOnboardingScreen(next) ? 'onboarding' : 'signup');
    }
  };

  const goToNext = () => {
    if (currentIndex < screenOrder.length - 1) {
      const next = screenOrder[currentIndex + 1];
      setDirection(1);
      setOnboarding3Skipped(false);
      setCurrentScreen(next);
      setActiveNavGroup(isOnboardingScreen(next) ? 'onboarding' : 'signup');
    }
  };

  const navigateTo = (next: ScreenId, dir = 1, skipToStacked = false) => {
    setDirection(dir);
    setOnboarding3Skipped(skipToStacked);
    setCurrentScreen(next);
    setActiveNavGroup(isOnboardingScreen(next) ? 'onboarding' : 'signup');
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 320 : -320,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -320 : 320,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full min-h-screen bg-[#E0E0DA] flex flex-col items-center justify-start py-5 px-3 md:px-6 select-none font-sans">
      {/* 1440px Centered Canvas Container */}
      <div className="w-full max-w-[1440px] flex flex-col gap-5 items-stretch">
        
        {/* ========================================================================= */}
        {/* TOP BAR / HEADER */}
        {/* ========================================================================= */}
        <header className="relative z-40 w-full min-h-[64px] bg-[#FEFEF8] rounded-[20px] px-5 py-3 flex flex-row items-center justify-between shadow-sm border border-black/[0.04]">
          {/* DailyUI SVG Logo */}
          <button
            type="button"
            onClick={() => {
              navigateTo('splash', -1);
              setActiveNavGroup('signup');
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Return to DailyUI home"
            className="w-[72px] h-[40px] flex items-center justify-center shrink-0 p-0 border-0 bg-transparent cursor-pointer transition-opacity hover:opacity-85"
          >
            <svg
              width="73"
              height="40"
              viewBox="0 0 73 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full block shrink-0"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M0 0.999999C0 0.447714 0.447715 0 1 0H71.1569C71.7091 0 72.1569 0.447715 72.1569 1V39C72.1569 39.5523 71.7091 40 71.1569 40H1C0.447718 40 0 39.5523 0 39V0.999999Z"
                fill="black"
              />
              <path
                d="M10.613 30.1777C10.1063 30.1777 9.69551 29.7669 9.69551 29.2602V23.7022C9.69551 23.1499 9.2478 22.7022 8.69551 22.7022H7.10172C6.64486 22.7022 6.27451 22.3319 6.27451 21.875C6.27451 21.4181 6.64486 21.0478 7.10172 21.0478H8.69551C9.2478 21.0478 9.69551 20.6001 9.69551 20.0478V17.4216C9.69551 16.8693 9.2478 16.4216 8.69551 16.4216H7.10171C6.64486 16.4216 6.27451 16.0512 6.27451 15.5944C6.27451 15.1375 6.64486 14.7672 7.10171 14.7672H8.69551C9.2478 14.7672 9.69551 14.3194 9.69551 13.7672V8.76059C9.69551 8.25389 10.1063 7.84314 10.613 7.84314C11.1197 7.84314 11.5304 8.25389 11.5304 8.76059V13.7672C11.5304 14.3194 11.9781 14.7672 12.5304 14.7672H13.9514C14.5037 14.7672 14.9514 14.3194 14.9514 13.7672V8.76059C14.9514 8.25389 15.3622 7.84314 15.8689 7.84314C16.3756 7.84314 16.7863 8.25389 16.7863 8.76059V13.7672C16.7863 14.3194 17.234 14.7672 17.7863 14.7672H19.2557C19.7126 14.7672 20.0829 15.1375 20.0829 15.5944C20.0829 16.0512 19.7126 16.4216 19.2557 16.4216H17.7863C17.234 16.4216 16.7863 16.8693 16.7863 17.4216V20.0478C16.7863 20.6001 17.234 21.0478 17.7863 21.0478H19.2557C19.7126 21.0478 20.0829 21.4181 20.0829 21.875C20.0829 22.3319 19.7126 22.7022 19.2557 22.7022H17.7863C17.234 22.7022 16.7863 23.1499 16.7863 23.7022V29.2602C16.7863 29.7669 16.3756 30.1777 15.8689 30.1777C15.3622 30.1777 14.9514 29.7669 14.9514 29.2602V23.7022C14.9514 23.1499 14.5037 22.7022 13.9514 22.7022H12.5304C11.9781 22.7022 11.5304 23.1499 11.5304 23.7022V29.2602C11.5304 29.7669 11.1197 30.1777 10.613 30.1777ZM11.5304 20.0478C11.5304 20.6001 11.9781 21.0478 12.5304 21.0478H13.9514C14.5037 21.0478 14.9514 20.6001 14.9514 20.0478V17.4216C14.9514 16.8693 14.5037 16.4216 13.9514 16.4216H12.5304C11.9781 16.4216 11.5304 16.8693 11.5304 17.4216V20.0478Z"
                fill="#E0E0DA"
              />
              <path
                d="M20.3367 30.1777C19.7844 30.1777 19.3367 29.73 19.3367 29.1777V8.84314C19.3367 8.29085 19.7844 7.84314 20.3367 7.84314H23.162C24.8621 7.84314 26.2305 8.28227 27.2672 9.16054C28.3038 10.0388 29.0606 11.3154 29.5375 12.9902C30.0351 14.6446 30.2839 16.6462 30.2839 18.9951C30.2839 20.6495 30.1698 22.1609 29.9418 23.5294C29.7137 24.8775 29.3301 26.0519 28.7911 27.0527C28.2727 28.0535 27.5471 28.8297 26.6141 29.3811C25.7018 29.9122 24.5511 30.1777 23.162 30.1777H20.3367ZM21.6381 27.1863C21.6381 27.7386 22.0858 28.1863 22.6381 28.1863H23.473C24.1779 28.1863 24.8103 28.0229 25.3701 27.6961C25.9299 27.3693 26.3964 26.8484 26.7696 26.1336C27.1635 25.4187 27.4538 24.4792 27.6404 23.315C27.8477 22.1303 27.9514 20.6801 27.9514 18.9645C27.9514 16.636 27.7648 14.8182 27.3916 13.511C27.0391 12.1834 26.5311 11.2439 25.8677 10.6924C25.2042 10.1205 24.406 9.83456 23.473 9.83456H22.6381C22.0858 9.83456 21.6381 10.2823 21.6381 10.8346V27.1863Z"
                fill="#E0E0DA"
              />
              <path
                d="M33.8063 30.4841C33.2051 30.4841 32.666 30.3309 32.1891 30.0245C31.7123 29.7181 31.3183 29.2484 31.0073 28.6152C30.6963 27.9616 30.4579 27.1038 30.292 26.0417C30.1262 24.9796 30.0432 23.6928 30.0432 22.1814C30.0432 20.0368 30.1987 18.3619 30.5097 17.1569C30.8207 15.9518 31.2561 15.1042 31.8159 14.614C32.3965 14.1033 33.0599 13.848 33.8063 13.848C34.3454 13.848 34.8015 13.9502 35.1747 14.1544C35.5687 14.3587 35.9004 14.6548 36.1699 15.0429C36.433 15.4017 36.6466 15.8382 36.8109 16.3526C36.8182 16.3754 36.8393 16.3909 36.8632 16.3909C36.8928 16.3909 36.917 16.3674 36.9178 16.3378L36.9515 15.1266C36.9666 14.5854 37.4097 14.1544 37.9511 14.1544H38.1245C38.6767 14.1544 39.1245 14.6021 39.1245 15.1544V29.1777C39.1245 29.73 38.6767 30.1777 38.1245 30.1777H37.9163C37.3641 30.1777 36.9163 29.73 36.9163 29.1777V27.9957C36.9163 27.9656 36.8919 27.9412 36.8618 27.9412C36.8386 27.9412 36.8179 27.956 36.8102 27.9778C36.5417 28.737 36.1728 29.3477 35.7034 29.81C35.2266 30.2594 34.5942 30.4841 33.8063 30.4841ZM34.646 28.7071C35.1229 28.7071 35.5272 28.5131 35.8589 28.125C36.2114 27.7369 36.4706 27.1548 36.6364 26.3787C36.823 25.5821 36.9163 24.6017 36.9163 23.4375V20.9252C36.9163 19.6998 36.823 18.6989 36.6364 17.9228C36.4498 17.1467 36.1907 16.5645 35.8589 16.1765C35.5272 15.7884 35.1229 15.5944 34.646 15.5944C34.024 15.5944 33.5368 15.8497 33.1843 16.3603C32.8526 16.8709 32.6142 17.6164 32.469 18.5968C32.3446 19.5568 32.2824 20.7516 32.2824 22.1814C32.2824 23.6111 32.3446 24.8162 32.469 25.7966C32.6142 26.7565 32.8526 27.4816 33.1843 27.9718C33.5368 28.462 34.024 28.7071 34.646 28.7071Z"
                fill="#E0E0DA"
              />
              <path
                d="M40.5887 30.1777C40.0364 30.1777 39.5887 29.73 39.5887 29.1777V15.1544C39.5887 14.6021 40.0364 14.1544 40.5887 14.1544H40.7968C41.349 14.1544 41.7968 14.6021 41.7968 15.1544V29.1777C41.7968 29.73 41.349 30.1777 40.7968 30.1777H40.5887ZM40.6772 11.5809C40.304 11.5809 39.9826 11.4685 39.7131 11.2439C39.4643 11.0192 39.3399 10.723 39.3399 10.3554C39.3399 9.96732 39.4643 9.67116 39.7131 9.46691C39.9826 9.24224 40.304 9.1299 40.6772 9.1299C41.0711 9.1299 41.3925 9.24224 41.6413 9.46691C41.9108 9.67116 42.0456 9.96732 42.0456 10.3554C42.0456 10.7435 41.9108 11.0498 41.6413 11.2745C41.3925 11.4788 41.0711 11.5809 40.6772 11.5809Z"
                fill="#E0E0DA"
              />
              <path
                d="M43.2296 30.1777C42.6773 30.1777 42.2296 29.73 42.2296 29.1777V8.84314C42.2296 8.29085 42.6773 7.84314 43.2296 7.84314H43.4377C43.99 7.84314 44.4377 8.29085 44.4377 8.84314V29.1777C44.4377 29.73 43.99 30.1777 43.4377 30.1777H43.2296Z"
                fill="#E0E0DA"
              />
              <path
                d="M45.2316 35.2941C44.7578 35.2941 44.3737 34.91 44.3737 34.4363V34.4181C44.3737 33.9544 44.7497 33.5784 45.2134 33.5784C45.5244 33.5784 45.7732 33.5069 45.9598 33.364C46.1672 33.221 46.3227 33.0065 46.4263 32.7206C46.5507 32.4551 46.644 32.1181 46.7062 31.7096L47.1416 29.2586C47.1327 29.4832 46.8102 29.5094 46.765 29.2893L43.905 15.3555C43.7777 14.7353 44.2514 14.1544 44.8845 14.1544H45.081C45.5701 14.1544 45.9874 14.5082 46.0675 14.9907L47.5148 23.7132L48.0019 27.2517C48.0079 27.2957 48.0455 27.3284 48.0898 27.3284C48.1345 27.3284 48.1722 27.2953 48.1779 27.251L48.6344 23.7132L50.0818 14.9907C50.1618 14.5082 50.5792 14.1544 51.0683 14.1544H51.2138C51.8432 14.1544 52.3161 14.7289 52.1952 15.3466L48.8832 32.261C48.7381 33.0168 48.51 33.6091 48.199 34.038C47.888 34.4873 47.5045 34.8039 47.0483 34.9877C46.6129 35.192 46.0946 35.2941 45.4933 35.2941H45.2316Z"
                fill="#E0E0DA"
              />
              <path
                d="M57.329 30.4841C56.0642 30.4841 55.0172 30.1879 54.1879 29.5956C53.3585 29.0033 52.7469 28.1556 52.353 27.0527C51.959 25.9498 51.7621 24.6324 51.7621 23.1005V8.84314C51.7621 8.29085 52.2098 7.84314 52.7621 7.84314H53.0324C53.5847 7.84314 54.0324 8.29085 54.0324 8.84314V23.0699C54.0324 24.3975 54.1671 25.4596 54.4367 26.2561C54.7062 27.0323 55.0898 27.5837 55.5874 27.9105C56.1057 28.2169 56.6862 28.3701 57.329 28.3701C58.0339 28.3701 58.6352 28.2067 59.1328 27.8799C59.6304 27.5327 60.0139 26.971 60.2835 26.1949C60.553 25.4187 60.6878 24.377 60.6878 23.0699V8.84314C60.6878 8.29085 61.1355 7.84314 61.6878 7.84314H61.927C62.4793 7.84314 62.927 8.29085 62.927 8.84314V23.1005C62.927 24.6936 62.7093 26.0417 62.2739 27.1446C61.8592 28.2475 61.2372 29.085 60.4079 29.6569C59.5785 30.2083 58.5522 30.4841 57.329 30.4841Z"
                fill="#E0E0DA"
              />
              <path
                d="M64.5188 30.1777C63.9665 30.1777 63.5187 29.73 63.5187 29.1777V8.84314C63.5187 8.29085 63.9665 7.84314 64.5188 7.84314H64.8823C65.4346 7.84314 65.8823 8.29085 65.8823 8.84314V29.1777C65.8823 29.73 65.4346 30.1777 64.8823 30.1777H64.5188Z"
                fill="#E0E0DA"
              />
            </svg>
          </button>

          {/* Hamburger Menu Icon */}
          <div className="flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
              aria-label={menuOpen ? "Close Menu" : "Navigation Menu"}
              aria-expanded={menuOpen}
              className="w-10 h-10 flex items-center justify-center p-0 bg-transparent border-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              <AnimatePresence mode="wait" initial={false}>
                {!menuOpen ? (
                  <motion.svg
                    key="hamburger"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full block shrink-0"
                  >
                    <path
                      d="M6.66797 8.3335H33.3346"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="round"
                      stroke="#0F0506"
                    />
                    <path
                      d="M6.66797 20H33.3346"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="round"
                      stroke="#0F0506"
                    />
                    <path
                      d="M6.66797 31.6665H33.3346"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="round"
                      stroke="#0F0506"
                    />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="close"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.15 }}
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full block shrink-0"
                  >
                    <path
                      d="M30 10L10 30"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="round"
                      stroke="#0F0506"
                    />
                    <path
                      d="M10 10L30 30"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="round"
                      stroke="#0F0506"
                    />
                  </motion.svg>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Quick Navigation Dropdown (Mobile full-width from rf_CD2umnU / Desktop 295px from RAUxEcc8Mj) */}
          <AnimatePresence>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-[calc(100%+12px)] z-50 w-full md:w-[295px] bg-[#FFFFFD] rounded-[20px] shadow-2xl border border-black/10 p-5 flex flex-col gap-2 font-sans select-none"
                  style={{
                    background: 'rgb(255, 255, 253)',
                    borderRadius: '20px',
                    padding: '20px',
                    gap: '8px',
                  }}
                >
                  {/* Item 1: Sign-up screens */}
                  <button
                    type="button"
                    onClick={() => {
                      navigateTo('splash', -1);
                      setActiveNavGroup('signup');
                      setMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full h-12 rounded-[12px] px-3 flex items-center justify-start border-0 cursor-pointer transition-colors ${
                      activeNavGroup === 'signup'
                        ? 'bg-[#0F0506] text-[#FFFFFD]'
                        : 'bg-[#FFFFFD] text-[#0F0506] hover:bg-black/[0.08] active:bg-[#0F0506] active:text-[#FFFFFD]'
                    }`}
                    style={{
                      fontSize: '20px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    Sign-up screens
                  </button>

                  {/* Item 2: Onboarding screens */}
                  <button
                    type="button"
                    onClick={() => {
                      navigateTo('onboarding-1', 1);
                      setActiveNavGroup('onboarding');
                      setMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full h-12 rounded-[12px] px-3 flex items-center justify-start border-0 cursor-pointer transition-colors ${
                      activeNavGroup === 'onboarding'
                        ? 'bg-[#0F0506] text-[#FFFFFD]'
                        : 'bg-[#FFFFFD] text-[#0F0506] hover:bg-black/[0.08] active:bg-[#0F0506] active:text-[#FFFFFD]'
                    }`}
                    style={{
                      fontSize: '20px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    Onboarding screens
                  </button>

                  {/* Item 3: Gallery */}
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryInitialFilter('All');
                      setActiveNavGroup('gallery');
                      setMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full h-12 rounded-[12px] px-3 flex items-center justify-start border-0 cursor-pointer transition-colors ${
                      activeNavGroup === 'gallery'
                        ? 'bg-[#0F0506] text-[#FFFFFD]'
                        : 'bg-[#FFFFFD] text-[#0F0506] hover:bg-black/[0.08] active:bg-[#0F0506] active:text-[#FFFFFD]'
                    }`}
                    style={{
                      fontSize: '20px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    Gallery
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </header>

        {activeNavGroup === 'gallery' ? (
          <GalleryView initialFilter={galleryInitialFilter} />
        ) : (
          <>
        {/* ========================================================================= */}
        {/* MAIN SHOWCASE CONTAINER (CARD ON DESKTOP, DIRECT ON MOBILE) */}
        {/* ========================================================================= */}
        <div className="w-full md:bg-[#FFFFFD] md:rounded-[40px] md:p-3 md:shadow-sm md:border md:border-black/[0.04]">
          <div className="w-full min-h-[950px] bg-transparent md:bg-[#E0E0DA] md:rounded-[32px] overflow-hidden flex flex-col items-center justify-start py-5 px-0 md:px-10 gap-2.5">
            
            {/* Top Showcase Controls Bar */}
            <div className="w-full max-w-[394px] md:max-w-none min-h-[48px] flex flex-row items-center justify-between">
              
              {/* Light / Dark Mode Toggle */}
              <div className="flex flex-row items-center h-[44px]">
                <button
                  type="button"
                  onClick={() => setThemeMode('light')}
                  className={`h-full min-w-[57px] px-3 py-3 rounded-[12px] flex items-center justify-center transition-all cursor-pointer border-0 ${
                    themeMode === 'light'
                      ? 'bg-[#0F0506] text-[#FEFEF8]'
                      : 'bg-transparent text-[#0F0506] hover:bg-black/5'
                  }`}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '20px',
                    fontWeight: 400,
                    letterSpacing: '-2px',
                    lineHeight: 1,
                  }}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setThemeMode('dark')}
                  className={`h-full min-w-[57px] px-3 py-3 rounded-[12px] flex items-center justify-center transition-all cursor-pointer border-0 ${
                    themeMode === 'dark'
                      ? 'bg-[#0F0506] text-[#FEFEF8]'
                      : 'bg-transparent text-[#0F0506] hover:bg-black/5'
                  }`}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '20px',
                    fontWeight: 400,
                    letterSpacing: '-2px',
                    lineHeight: 1,
                  }}
                >
                  Dark
                </button>
              </div>

              {/* Navigation Arrows < > */}
              <div className="flex flex-row items-center gap-0 md:gap-1">
                <button
                  type="button"
                  onClick={goToPrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous Screen"
                  className={`w-12 h-12 bg-[#0F0506] rounded-[12px] flex items-center justify-center border-0 transition-all ${
                    currentIndex === 0
                      ? 'opacity-25 cursor-not-allowed'
                      : 'opacity-100 hover:scale-105 active:scale-95 cursor-pointer shadow-sm'
                  }`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 block shrink-0"
                  >
                    <path
                      d="M14.3346 16.6654L9.66797 11.9987L14.3346 7.33203"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#FCFCED"
                    />
                  </svg>
                </button>
                
                <button
                  type="button"
                  onClick={goToNext}
                  disabled={currentIndex === screenOrder.length - 1}
                  aria-label="Next Screen"
                  className={`w-12 h-12 bg-[#0F0506] rounded-[12px] flex items-center justify-center border-0 transition-all ${
                    currentIndex === screenOrder.length - 1
                      ? 'opacity-25 cursor-not-allowed'
                      : 'opacity-100 hover:scale-105 active:scale-95 cursor-pointer shadow-sm'
                  }`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 block shrink-0"
                  >
                    <path
                      d="M9.66927 16.6654L14.3359 11.9987L9.66927 7.33203"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#FCFCED"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Center Phone Mockup Showcase */}
            <div className="w-full flex items-center justify-center py-0 md:py-4">
              <div
                className="w-full max-w-[394px] md:w-[394px] h-[852px] bg-[#FEFEF8] rounded-[32px] overflow-hidden flex flex-col justify-start items-start relative shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-black/[0.03]"
                style={{ background: currentScreen === 'splash' && themeMode === 'dark' ? 'rgb(9, 3, 4)' : themeMode === 'dark' ? 'rgb(15, 5, 6)' : 'rgb(254, 254, 248)' }}
              >
                {/* Screen Transition Container */}
                <div className="w-full h-full relative overflow-hidden">
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    {currentScreen === 'splash' && (
                      <motion.div
                        key="splash"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <SplashScreen
                          isDark={themeMode === "dark"}
                          onNavigateToSignUp={() => navigateTo('signup', 1)}
                          onSocialAuth={(p) => {
                            showToast(`Authenticating with ${p === 'apple' ? 'Apple' : 'Google'}...`);
                            setTimeout(() => navigateTo('confirmation', 1), 600);
                          }}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'signup' && (
                      <motion.div
                        key="signup"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <SignUpScreen
                          isDark={themeMode === "dark"}
                          onBack={() => navigateTo('splash', -1)}
                          onNavigateToLogIn={() => navigateTo('login', 1)}
                          onSubmit={(data) => {
                            showToast(`Account created for ${data.firstName || 'user'}!`);
                            navigateTo('confirmation', 1);
                          }}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'login' && (
                      <motion.div
                        key="login"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <LogInScreen
                          isDark={themeMode === "dark"}
                          onBack={() => navigateTo('splash', -1)}
                          onNavigateToSignUp={() => navigateTo('signup', -1)}
                          onSubmit={() => {
                            showToast('Logged in successfully!');
                            navigateTo('confirmation', 1);
                          }}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'confirmation' && (
                      <motion.div
                        key="confirmation"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <ConfirmationScreen
                          isDark={themeMode === "dark"}
                          onClose={() => navigateTo('splash', -1)}
                          onSetUpFilters={() => navigateTo('onboarding-1', 1)}
                          onBrowseMap={() => navigateTo('onboarding-1', 1)}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'onboarding-1' && (
                      <motion.div
                        key="onboarding-1"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <OnboardingScreen1
                          isDark={themeMode === "dark"}
                          onNext={() => navigateTo('onboarding-2', 1)}
                          onSkip={() => navigateTo('onboarding-3', 1, true)}
                          onActionToast={showToast}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'onboarding-2' && (
                      <motion.div
                        key="onboarding-2"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <OnboardingScreen2
                          isDark={themeMode === "dark"}
                          onNext={() => navigateTo('onboarding-3', 1, false)}
                          onSkip={() => navigateTo('onboarding-3', 1, true)}
                          onActionToast={showToast}
                        />
                      </motion.div>
                    )}

                    {currentScreen === 'onboarding-3' && (
                      <motion.div
                        key="onboarding-3"
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: 'spring', stiffness: 320, damping: 32 },
                          opacity: { duration: 0.2 },
                        }}
                        className="w-full h-full"
                      >
                        <OnboardingScreen3
                          isDark={themeMode === "dark"}
                          initialStacked={onboarding3Skipped}
                          onFinish={() => {
                            showToast('Welcome to Stash — happy hunting!');
                            setGalleryInitialFilter('Props');
                            setActiveNavGroup('gallery');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM AVATAR STRIP */}
        {/* ========================================================================= */}
        <div
          id="avatar-gallery"
          className="w-full flex flex-col items-center"
        >
          {/* Mobile Avatar Gallery (< md): Pill strip -> expands on tap to 354px hero + 7 squircles */}
          <div className="w-full max-w-[394px] md:hidden">
            {selectedMobileAvatarIndex === null ? (
              <div
                onClick={() => setSelectedMobileAvatarIndex(0)}
                role="button"
                tabIndex={0}
                aria-label="Open character gallery"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedMobileAvatarIndex(0);
                  }
                }}
                className="w-full bg-[#FFFFFD] rounded-full p-2 shadow-sm border border-black/[0.04] flex flex-row items-center justify-between gap-1 cursor-pointer"
              >
                {avatars.map((av, idx) => (
                  <button
                    key={av.id}
                    type="button"
                    aria-label={`View ${av.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedMobileAvatarIndex(idx);
                    }}
                    className="flex-1 min-w-0 aspect-square rounded-[20px] overflow-hidden p-0 border-0 bg-transparent cursor-pointer transition-transform active:scale-95"
                  >
                    <img
                      src={av.src}
                      alt={av.name}
                      className="w-full h-full object-cover block select-none pointer-events-none"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0.9, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="w-full bg-[#FFFFFD] rounded-[40px] p-5 shadow-sm border border-black/[0.04] flex flex-col items-start gap-1"
              >
                {/* Expanded 354x354 Preview Image (tap to collapse) */}
                <div
                  onClick={() => setSelectedMobileAvatarIndex(null)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Close ${avatars[selectedMobileAvatarIndex].name} preview`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedMobileAvatarIndex(null);
                    }
                  }}
                  className="w-full aspect-square rounded-[40px] overflow-hidden cursor-pointer relative"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={avatars[selectedMobileAvatarIndex].id}
                      src={avatars[selectedMobileAvatarIndex].src}
                      alt={avatars[selectedMobileAvatarIndex].name}
                      initial={{ opacity: 0.6, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="w-full h-full object-cover block select-none pointer-events-none"
                    />
                  </AnimatePresence>
                </div>

                {/* Bottom 7-Thumbnail Row (active index at opacity 0.2 per ughU2H4FDh..n-zoY3CUYO) */}
                <div className="w-full flex flex-row items-center justify-between gap-1">
                  {avatars.map((av, idx) => {
                    const isSelected = selectedMobileAvatarIndex === idx;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        aria-label={`Select ${av.name}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedMobileAvatarIndex(isSelected ? null : idx)}
                        className={`flex-1 min-w-0 aspect-square rounded-[20px] overflow-hidden p-0 border-0 bg-transparent cursor-pointer transition-opacity duration-200 ${
                          isSelected ? 'opacity-20' : 'opacity-100'
                        }`}
                      >
                        <img
                          src={av.src}
                          alt={av.name}
                          className="w-full h-full object-cover block select-none pointer-events-none"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Desktop Avatar Gallery (>= md): Horizontal hover-to-expand strip */}
          <div className="hidden md:block w-full bg-[#FFFFFD] rounded-[40px] p-3 shadow-sm border border-black/[0.04] overflow-hidden">
            <div
              className="w-full flex flex-row items-start justify-start gap-1 overflow-x-auto no-scrollbar"
              onMouseLeave={() => setHoveredAvatarIndex(null)}
            >
              {avatars.map((av, idx) => {
                const isHovered = hoveredAvatarIndex === idx;
                const hasHover = hoveredAvatarIndex !== null;

                return (
                  <motion.div
                    key={av.id}
                    layout
                    onMouseEnter={() => setHoveredAvatarIndex(idx)}
                    onClick={() =>
                      setHoveredAvatarIndex(hoveredAvatarIndex === idx ? null : idx)
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    className={`relative rounded-[40px] overflow-hidden cursor-pointer transition-shadow ${
                      isHovered
                        ? 'w-[387px] h-[387px] shrink-0 shadow-xl ring-2 ring-black/10'
                        : hasHover
                        ? 'flex-1 min-w-[70px] h-[167px] shrink-0'
                        : 'flex-1 min-w-[70px] h-[167px] shrink-0'
                    }`}
                    style={{
                      borderRadius: '40px',
                    }}
                  >
                    <img
                      src={av.src}
                      alt={av.name}
                      className="w-full h-full object-cover block select-none pointer-events-none"
                      loading="lazy"
                    />
                    
                    {/* Persona name & role overlay on hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.18 }}
                          className="absolute inset-x-4 bottom-4 bg-black/60 backdrop-blur-md rounded-[24px] p-3 text-center text-[#FEFEF8] pointer-events-none"
                        >
                          <p className="text-sm font-bold font-sans tracking-tight">{av.name}</p>
                          <p className="text-xs text-stone-300 font-sans">{av.role}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* FOOTER BAR */}
        {/* ========================================================================= */}
        <footer className="w-full bg-[#FFFFFD] rounded-[40px] p-3 md:p-2.5 shadow-sm border border-black/[0.04]">
          <div className="w-full min-h-[40px] bg-[#E0E0DA] rounded-[20px] md:rounded-full px-6 min-[400px]:px-10 md:px-8 py-3 md:py-2.5 flex flex-row items-center justify-between gap-2">
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '16px',
                fontWeight: 500,
                color: 'rgb(116, 110, 111)',
                letterSpacing: '-1.5px',
                margin: 0,
                padding: 0,
                lineHeight: 1,
              }}
            >
              © 2026 DailyUI by{' '}
              <a
                href="https://x.com/passi0nfruitdsg"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black hover:underline transition-colors"
                style={{
                  color: 'inherit',
                  textDecoration: 'none',
                }}
              >
                @passi0nfruitdsg.
              </a>
            </p>
            <a
              href="https://x.com/passi0nfruitdsg"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black hover:underline transition-colors"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '16px',
                fontWeight: 500,
                color: 'rgb(116, 110, 111)',
                letterSpacing: '-1.5px',
                textTransform: 'lowercase',
                margin: 0,
                padding: 0,
                lineHeight: 1,
                textDecoration: 'none',
              }}
            >
              x.com
            </a>
          </div>
        </footer>

      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-6 z-50 bg-stone-900/90 text-stone-100 border border-stone-700/80 px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-medium backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Frame139;
