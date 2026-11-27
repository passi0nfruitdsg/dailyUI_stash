import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import basemapImg from '../../assets/onboarding/basemap.png';
import pin27Img from '../../assets/onboarding/pin_27.png';
import pin31Img from '../../assets/onboarding/pin_31.png';
import pin39Img from '../../assets/onboarding/pin_39.png';
import rug1Img from '../../assets/onboarding/rug_1.png';
import rug2Img from '../../assets/onboarding/rug_2.png';

import elenaImg from '../../assets/gallery/gallery_1_elena.png';
import mayaImg from '../../assets/gallery/gallery_3_maya.png';
import soraImg from '../../assets/gallery/gallery_6_sora.png';
import tariqImg from '../../assets/gallery/gallery_7_tariq.png';
import amaraImg from '../../assets/gallery/gallery_9_amara.png';
import leoV3Img from '../../assets/variants/leo_v3.png';
import marcusV1Img from '../../assets/variants/marcus_v1.png';

import propCredenzaImg from '../../assets/props/prop_01.png';
import propTapeImg from '../../assets/props/prop_14.png';
import propReceiverImg from '../../assets/props/prop_15.png';
import propLampSofaImg from '../../assets/props/prop_17.png';
import propCoffeeChromeImg from '../../assets/props/prop_20.png';
import propCoffeeBooksImg from '../../assets/props/prop_21.png';

/* -------------------------------------------------------------------------- */
/* Shared Onboarding Icons                                                    */
/* -------------------------------------------------------------------------- */

const HousePinIcon: React.FC<{ color?: string }> = ({ color = '#0F0506' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="block shrink-0">
    <path
      d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 21V13H15V21"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CameraOutlineIcon: React.FC<{ color?: string }> = ({ color = '#0F0506' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="block shrink-0">
    <path
      d="M14 4C14.36 4 14.71 4.1 15.02 4.28C15.33 4.47 15.59 4.73 15.76 5.05L16.24 5.95C16.41 6.27 16.67 6.53 16.98 6.72C17.29 6.9 17.64 7 18 7H20C20.53 7 21.04 7.21 21.41 7.59C21.79 7.96 22 8.47 22 9V18C22 18.53 21.79 19.04 21.41 19.41C21.04 19.79 20.53 20 20 20H4C3.47 20 2.96 19.79 2.59 19.41C2.21 19.04 2 18.53 2 18V9C2 8.47 2.21 7.96 2.59 7.59C2.96 7.21 3.47 7 4 7H6C6.36 7 6.71 6.9 7.02 6.72C7.33 6.53 7.58 6.27 7.76 5.95L8.24 5.05C8.42 4.73 8.67 4.47 8.98 4.28C9.29 4.1 9.64 4 10 4H14Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="13" r="3" stroke={color} strokeWidth="2" />
  </svg>
);

const ChevronIcon: React.FC<{ rotated?: boolean; color?: string }> = ({
  rotated = false,
  color = '#0F0506',
}) => (
  <motion.svg
    animate={{ rotate: rotated ? 180 : 0 }}
    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className="block shrink-0"
  >
    <path
      d="M4 6L8 10L12 6"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

const BookmarkIcon: React.FC<{ filled?: boolean }> = ({ filled = false }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="block shrink-0">
    <path
      d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z"
      fill={filled ? '#FCFCED' : 'none'}
      stroke="#FCFCED"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DotsVerticalIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="block shrink-0">
    <circle cx="12" cy="5" r="1.75" fill="#FCFCED" />
    <circle cx="12" cy="12" r="1.75" fill="#FCFCED" />
    <circle cx="12" cy="19" r="1.75" fill="#FCFCED" />
  </svg>
);

const PlusIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="block shrink-0">
    <path d="M10 4V16M4 10H16" stroke="#383030" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* 1. Onboarding Screen 1 — Map ("Victorian Manor Cleanout")                  */
/* -------------------------------------------------------------------------- */

interface OnboardingScreen1Props {
  onNext: () => void;
  onSkip: () => void;
  onActionToast?: (msg: string) => void;
  isDark?: boolean;
}

export const OnboardingScreen1: React.FC<OnboardingScreen1Props> = ({
  onNext,
  onSkip,
  onActionToast,
  isDark = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="w-full h-full relative overflow-hidden flex flex-col justify-end select-none transition-colors duration-300"
      style={{
        background: isExpanded
          ? '#D58936'
          : isDark
          ? 'rgb(15, 5, 6)'
          : 'rgb(254, 254, 248)',
        borderRadius: '32px',
        padding: '12px',
      }}
    >
      {/* Bronze Card Container — expands from 696px bottom card to full 852px yellow screen */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full bg-[#D58936] rounded-[20px] flex flex-col overflow-hidden"
        style={{
          height: isExpanded ? '100%' : '696px',
        }}
      >
        {/* Header Bar (clickable arrow expands/collapses) */}
        <div className="w-full p-3 flex flex-col gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse neighborhood details' : 'Expand neighborhood map'}
            className="w-full flex flex-row items-start gap-2 bg-transparent border-0 p-0 cursor-pointer text-left"
          >
            <div className="w-12 h-12 rounded-[12px] bg-[#DC9D58] flex items-center justify-center shrink-0">
              <HousePinIcon />
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-2">
              <div className="w-full min-h-[48px] flex items-center justify-between gap-2">
                <p
                  className="m-0 truncate"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '20px',
                    fontWeight: 400,
                    lineHeight: 1,
                    color: '#0F0506',
                  }}
                >
                  Victorian Manor Cleanout
                </p>
                <div className="w-6 h-6 flex items-center justify-center shrink-0">
                  <ChevronIcon rotated={isExpanded} />
                </div>
              </div>

              {/* Expanded Meta Chips */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="w-full flex flex-col gap-1 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-wrap gap-1">
                      <span
                        className="px-2 py-2 rounded-[8px] bg-[#DC9D58] text-[#383030] leading-none"
                        style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                      >
                        1.2 miles away
                      </span>
                      <span
                        className="px-2 py-2 rounded-[8px] bg-[#DC9D58] text-[#383030] leading-none capitalize"
                        style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                      >
                        Opens Saturday, 8:00 AM
                      </span>
                    </div>

                    <div className="px-2 py-1 rounded-[8px] bg-[#DC9D58] inline-flex items-center gap-2 self-start">
                      <div className="flex items-center -space-x-1.5">
                        <img
                          src={mayaImg}
                          alt="Maya"
                          className="w-6 h-6 rounded-[8px] object-cover border border-[#383030]"
                        />
                        <img
                          src={amaraImg}
                          alt="Amara"
                          className="w-6 h-6 rounded-[8px] object-cover border border-[#383030]"
                        />
                        <img
                          src={pin31Img}
                          alt="Neighbor"
                          className="w-6 h-6 rounded-[8px] object-cover border border-[#383030]"
                        />
                      </div>
                      <span
                        className="text-[#383030] leading-none capitalize"
                        style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                      >
                        +12 Neighbours Are Going
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onActionToast?.('Invite link copied for neighbours!')}
                      className="inline-flex items-center gap-1 self-start bg-transparent border-0 p-0 cursor-pointer group"
                    >
                      <span className="w-7 h-7 rounded-[8px] bg-[#DC9D58] flex items-center justify-center group-hover:brightness-95">
                        <PlusIcon />
                      </span>
                      <span
                        className="px-2 py-2 rounded-[8px] bg-[#DC9D58] text-[#383030] leading-none capitalize group-hover:brightness-95"
                        style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                      >
                        Invite More Neighbours
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        </div>

        {/* Map Canvas Container */}
        <div className="flex-1 min-h-0 w-full px-3 pb-3 flex flex-col">
          <div className="relative w-full flex-1 min-h-0 rounded-[20px] overflow-hidden bg-[#cfc9be]">
            {/* Basemap Image */}
            <img
              src={basemapImg}
              alt="Neighborhood estate sale map"
              className="absolute inset-0 w-full h-full object-cover scale-[1.18] select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-[#0F0506]/15 pointer-events-none" />

            {/* Map Avatar Pin Clusters */}
            {/* Top-right single pin */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onActionToast?.('Elena checked in near Myrtle Ave')}
              className="absolute right-[18px] top-[18px] w-[58px] h-[58px] rounded-[16px] rounded-bl-none border-4 border-[#0F0506] overflow-hidden shadow-md cursor-pointer p-0 bg-amber-400"
            >
              <img src={elenaImg} alt="Elena pin" className="w-full h-full object-cover" />
            </motion.button>

            {/* Left-middle 3-pin cluster */}
            <div className="absolute left-[14px] top-[195px] w-[114px] h-[116px] pointer-events-auto">
              <motion.div
                whileHover={{ scale: 1.06, zIndex: 10 }}
                className="absolute left-[32px] top-0 w-[58px] h-[58px] rounded-[16px] border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={marcusV1Img} alt="Scout pin" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.06, zIndex: 10 }}
                className="absolute left-0 top-[40px] w-[58px] h-[58px] rounded-[16px] rounded-bl-none border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={pin27Img} alt="Neighbor pin" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.06, zIndex: 10 }}
                className="absolute left-[54px] top-[54px] w-[58px] h-[58px] rounded-[16px] border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={mayaImg} alt="Maya pin" className="w-full h-full object-cover" />
              </motion.div>
            </div>

            {/* Center 2-pin cluster */}
            <div className="absolute left-[184px] top-[282px] w-[90px] h-[94px]">
              <motion.div
                whileHover={{ scale: 1.06, zIndex: 10 }}
                className="absolute left-0 top-0 w-[58px] h-[58px] rounded-[16px] border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={amaraImg} alt="Amara pin" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.06, zIndex: 10 }}
                className="absolute left-[28px] top-[30px] w-[58px] h-[58px] rounded-[16px] rounded-br-none border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={pin31Img} alt="Scout pin" className="w-full h-full object-cover" />
              </motion.div>
            </div>

            {/* Bottom-left pin (visible when expanded) */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              className="absolute left-[76px] bottom-[34px] w-[58px] h-[58px] rounded-[16px] rounded-bl-none border-4 border-[#0F0506] overflow-hidden shadow-md"
            >
              <img src={pin39Img} alt="Scout pin" className="w-full h-full object-cover" />
            </motion.div>

            {/* Bottom-right rotated 3-pin cluster */}
            <div className="absolute right-[14px] bottom-[16px] w-[118px] h-[112px]">
              <motion.div
                whileHover={{ scale: 1.08, zIndex: 10 }}
                className="absolute left-0 top-[20px] -rotate-[16deg] w-[56px] h-[56px] rounded-[16px] border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={soraImg} alt="Sora pin" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.08, zIndex: 10 }}
                className="absolute left-[46px] top-0 rotate-[22deg] w-[56px] h-[56px] rounded-[16px] border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={leoV3Img} alt="Leo pin" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.08, zIndex: 10 }}
                className="absolute left-[54px] top-[52px] w-[56px] h-[56px] rounded-[16px] rounded-br-none border-4 border-[#0F0506] overflow-hidden shadow-md"
              >
                <img src={tariqImg} alt="Tariq pin" className="w-full h-full object-cover" />
              </motion.div>
            </div>

            {/* Floating Bottom Onboarding Card (hidden when expanded to full yellow map) */}
            <AnimatePresence>
              {!isExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 28 }}
                  transition={{ duration: 0.22 }}
                  className="absolute inset-x-3 bottom-3 bg-[#FEFEF8] rounded-[20px] p-5 flex flex-col gap-5 shadow-xl"
                >
                  {/* Progress & Skip */}
                  <div className="w-full flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="h-2 w-[39px] rounded-[12px] bg-[#0F0506]" />
                      <div className="h-2 w-3 rounded-[12px] bg-[#F0E8E7]" />
                      <div className="h-2 w-3 rounded-[12px] bg-[#F0E8E7]" />
                    </div>
                    <button
                      type="button"
                      onClick={onSkip}
                      className="px-3 py-2 rounded-[12px] bg-[#F6ECE6] text-[#0F0506] border-0 cursor-pointer hover:bg-[#eadad1] transition-colors leading-none"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                    >
                      Skip
                    </button>
                  </div>

                  {/* Copy */}
                  <div className="flex flex-col gap-1">
                    <h2
                      className="m-0"
                      style={{
                        fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
                        fontSize: '36px',
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: '-0.75px',
                        color: '#1C1917',
                      }}
                    >
                      Turn Saturday morning to a treasure hunt.
                    </h2>
                    <p
                      className="m-0"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: '16px',
                        fontWeight: 400,
                        lineHeight: 1.15,
                        color: '#0F0506',
                      }}
                    >
                      We map estate sales, church basements, and independent flea markets within driving distance.
                    </p>
                  </div>

                  {/* Next CTA */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={onNext}
                    className="w-full h-[56px] rounded-[12px] bg-[#D58936] text-[#0F0506] border-0 cursor-pointer flex items-center justify-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:brightness-95 transition-all"
                    style={{
                      fontFamily: "'Arimo', sans-serif",
                      fontSize: '16px',
                      fontWeight: 500,
                      lineHeight: '16px',
                    }}
                  >
                    Next
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Onboarding Screen 2 — Lookbook ("Thursday Night Lookbook")              */
/* -------------------------------------------------------------------------- */

interface OnboardingScreen2Props {
  onNext: () => void;
  onSkip: () => void;
  onActionToast?: (msg: string) => void;
  isDark?: boolean;
}

export const OnboardingScreen2: React.FC<OnboardingScreen2Props> = ({
  onNext,
  onSkip,
  onActionToast,
  isDark = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({
    receiver: true,
  });

  const toggleBookmark = (id: string, title: string) => {
    setBookmarkedIds((prev) => {
      const next = !prev[id];
      onActionToast?.(next ? `Bookmarked "${title}"` : `Removed "${title}"`);
      return { ...prev, [id]: next };
    });
  };

  const labelBg = isExpanded ? 'bg-[#825421]' : 'bg-[#956026]';

  return (
    <div
      className="w-full h-full relative overflow-hidden flex flex-col justify-end select-none transition-colors duration-300"
      style={{
        background: isExpanded
          ? '#D58936'
          : isDark
          ? 'rgb(15, 5, 6)'
          : 'rgb(252, 252, 237)',
        borderRadius: '32px',
        padding: '12px',
      }}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full bg-[#D58936] rounded-[20px] flex flex-col relative overflow-hidden"
        style={{
          height: isExpanded ? '100%' : '680px',
        }}
      >
        {/* Header Bar */}
        <div className="w-full p-3 shrink-0 z-20">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse lookbook' : 'Expand full scrollable lookbook'}
            className="w-full flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer text-left"
          >
            <div
              className={`w-12 h-12 rounded-[8px] flex items-center justify-center shrink-0 transition-colors ${
                isExpanded ? 'bg-[#956026]' : 'bg-[#DC9D58]'
              }`}
            >
              <CameraOutlineIcon color={isExpanded ? '#FCFCED' : '#0F0506'} />
            </div>
            <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
              <p
                className="m-0 truncate"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '20px',
                  fontWeight: 400,
                  lineHeight: 1,
                  color: '#0F0506',
                }}
              >
                Thursday Night Lookbook
              </p>
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <ChevronIcon rotated={isExpanded} />
              </div>
            </div>
          </button>
        </div>

        {/* Scrollable Lookbook Feed (stays scrollable inside the 852px phone!) */}
        <div
          className={`flex-1 min-h-0 w-full flex flex-col gap-3 px-3 ${
            isExpanded ? 'overflow-y-auto no-scrollbar pb-4' : 'overflow-hidden pb-3'
          }`}
        >
          {/* Item 1: 1968 Danish Teak Credenza */}
          <div className="w-full flex flex-col gap-2 shrink-0">
            <div className="relative w-full aspect-square rounded-[20px] overflow-hidden">
              <img
                src={propCredenzaImg}
                alt="1968 Danish Teak Credenza"
                className="w-full h-full object-cover block"
              />
              <span
                className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                Available
              </span>
            </div>
            <div className="w-full flex items-center gap-2">
              <div
                className={`flex-1 min-w-0 h-12 px-3 rounded-[8px] ${labelBg} flex items-center text-[#FCFCED] transition-colors`}
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                <span className="truncate">1968 Danish Teak Credenza</span>
              </div>
              <button
                type="button"
                aria-label="Bookmark 1968 Danish Teak Credenza"
                onClick={() => toggleBookmark('credenza', '1968 Danish Teak Credenza')}
                className={`w-12 h-12 rounded-[8px] ${labelBg} border-0 flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110 active:scale-95 transition-all`}
              >
                <BookmarkIcon filled={!!bookmarkedIds.credenza} />
              </button>
            </div>
          </div>

          {/* Item 2: Hand-Woven Oushak Rug (Horizontal 2-photo row) */}
          <div className="w-full flex flex-col gap-2 shrink-0">
            <div className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar">
              <div className="relative w-[219px] h-[219px] rounded-[20px] overflow-hidden shrink-0">
                <img
                  src={rug1Img}
                  alt="Hand-Woven Oushak Rug"
                  className="w-full h-full object-cover block"
                />
                <span
                  className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                >
                  Available
                </span>
              </div>
              <div className="relative w-[219px] h-[219px] rounded-[20px] overflow-hidden shrink-0">
                <img
                  src={rug2Img}
                  alt="Hand-Woven Oushak Rug detail"
                  className="w-full h-full object-cover block"
                />
                <span
                  className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                >
                  Available
                </span>
              </div>
            </div>
            <div className="w-full flex items-center gap-2">
              <div
                className={`flex-1 min-w-0 h-12 px-3 rounded-[8px] ${labelBg} flex items-center text-[#FCFCED] transition-colors`}
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                <span className="truncate">Hand-Woven Oushak Rug</span>
              </div>
              <button
                type="button"
                aria-label="Bookmark Hand-Woven Oushak Rug"
                onClick={() => toggleBookmark('rug', 'Hand-Woven Oushak Rug')}
                className={`w-12 h-12 rounded-[8px] ${labelBg} border-0 flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110 active:scale-95 transition-all`}
              >
                <BookmarkIcon filled={!!bookmarkedIds.rug} />
              </button>
            </div>
          </div>

          {/* Item 3: Marantz Receiver & Hi-Fi Setup */}
          <div className="w-full flex flex-col gap-2 shrink-0">
            <div className="relative w-full aspect-square rounded-[20px] overflow-hidden">
              <img
                src={propReceiverImg}
                alt="Marantz Receiver & Hi-Fi Setup"
                className="w-full h-full object-cover block"
              />
              <span
                className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/25 backdrop-blur-md text-[#FCFCED] leading-none"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                Claimed
              </span>
            </div>
            <div className="w-full flex items-center gap-2">
              <div
                className={`flex-1 min-w-0 h-12 px-3 rounded-[8px] ${labelBg} flex items-center text-[#FCFCED] transition-colors`}
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                <span className="truncate">Marantz Receiver & Hi-Fi Setup</span>
              </div>
              <button
                type="button"
                aria-label="Bookmark Marantz Receiver & Hi-Fi Setup"
                onClick={() => toggleBookmark('receiver', 'Marantz Receiver & Hi-Fi Setup')}
                className={`w-12 h-12 rounded-[8px] ${labelBg} border-0 flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110 active:scale-95 transition-all`}
              >
                <BookmarkIcon filled={!!bookmarkedIds.receiver} />
              </button>
            </div>
          </div>

          {/* Item 4: Smoked Glass Coffee Table */}
          <div className="w-full flex flex-col gap-2 shrink-0">
            <div className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar">
              <div className="relative w-[219px] h-[219px] rounded-[20px] overflow-hidden shrink-0">
                <img
                  src={propCoffeeChromeImg}
                  alt="Smoked Glass Coffee Table"
                  className="w-full h-full object-cover block"
                />
                <span
                  className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                >
                  Available
                </span>
              </div>
              <div className="relative w-[219px] h-[219px] rounded-[20px] overflow-hidden shrink-0">
                <img
                  src={propCoffeeBooksImg}
                  alt="Smoked Glass Coffee Table angle"
                  className="w-full h-full object-cover block"
                />
                <span
                  className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                >
                  Available
                </span>
              </div>
            </div>
            <div className="w-full flex items-center gap-2">
              <div
                className={`flex-1 min-w-0 h-12 px-3 rounded-[8px] ${labelBg} flex items-center text-[#FCFCED] transition-colors`}
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
              >
                <span className="truncate">Smoked Glass Coffee Table</span>
              </div>
              <button
                type="button"
                aria-label="Bookmark Smoked Glass Coffee Table"
                onClick={() => toggleBookmark('table', 'Smoked Glass Coffee Table')}
                className={`w-12 h-12 rounded-[8px] ${labelBg} border-0 flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110 active:scale-95 transition-all`}
              >
                <BookmarkIcon filled={!!bookmarkedIds.table} />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Onboarding Card (dismissed when arrow expands full yellow lookbook) */}
        <AnimatePresence>
          {!isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 28 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-x-3 bottom-3 z-30 bg-[#FEFEF8] rounded-[20px] p-5 flex flex-col gap-5 shadow-xl"
            >
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-3 rounded-[12px] bg-[#F0E8E7]" />
                  <div className="h-2 w-[39px] rounded-[12px] bg-[#0F0506]" />
                  <div className="h-2 w-3 rounded-[12px] bg-[#F0E8E7]" />
                </div>
                <button
                  type="button"
                  onClick={onSkip}
                  className="px-3 py-2 rounded-[12px] bg-[#F6ECE6] text-[#0F0506] border-0 cursor-pointer hover:bg-[#eadad1] transition-colors leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
                >
                  Skip
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <h2
                  className="m-0"
                  style={{
                    fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
                    fontSize: '36px',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.75px',
                    color: '#1C1917',
                  }}
                >
                  Call dibs before the doors open.
                </h2>
                <p
                  className="m-0"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.15,
                    color: '#0F0506',
                  }}
                >
                  Browse photo lookbooks, bookmark the pieces you want, and know exactly which line is worth standing in on Saturday.
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onNext}
                className="w-full h-[56px] rounded-[12px] bg-[#D58936] text-[#0F0506] border-0 cursor-pointer flex items-center justify-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:brightness-95 transition-all"
                style={{
                  fontFamily: "'Arimo', sans-serif",
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: '16px',
                }}
              >
                Next
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Onboarding Screen 3 — Motion Feed -> Stacked Deck ("Never hunt alone.") */
/* -------------------------------------------------------------------------- */

interface OnboardingScreen3Props {
  initialStacked?: boolean;
  onFinish: () => void;
  isDark?: boolean;
}

const SCOUT_POSTS = [
  {
    id: 's',
    initial: 'S',
    images: [propTapeImg],
    message: "Found that mid-century stereo y’all wanted, still here for $40!",
    tag: null as string | null,
    time: '12:19 PM',
    badgeDark: false,
  },
  {
    id: 'm',
    initial: 'M',
    images: [propCoffeeChromeImg, propCoffeeBooksImg],
    message:
      'Anyone want 3 of the 6 Marcel Breuer style chrome chairs at the Elm Street sale? I only have room for 3!',
    tag: 'Split Request',
    time: '13:32 PM',
    badgeDark: false,
  },
  {
    id: 'o',
    initial: 'o',
    images: [propLampSofaImg],
    message:
      'Left on the porch sale on 4th Ave. Too wide for my hallway, hope a fellow scout grabs it!',
    tag: null as string | null,
    time: '14:42 PM',
    badgeDark: true,
  },
];

export const OnboardingScreen3: React.FC<OnboardingScreen3Props> = ({
  initialStacked = false,
  onFinish,
  isDark = false,
}) => {
  const [isStacked, setIsStacked] = useState(initialStacked);
  const [visibleCount, setVisibleCount] = useState(initialStacked ? 3 : 0);
  const [frontCardIndex, setFrontCardIndex] = useState(0);
  const [promoCycle, setPromoCycle] = useState(0);

  const feedRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);

  // Sync if initialStacked turns true via Skip button
  useEffect(() => {
    if (initialStacked) {
      setIsStacked(true);
      setVisibleCount(3);
    }
  }, [initialStacked]);

  // Choreographed motion-design promo: pop up chats + smooth auto-scroll to bottom -> rush & stack
  useEffect(() => {
    if (isStacked) return;
    userInteractedRef.current = false;
    setVisibleCount(1);

    const t2 = window.setTimeout(() => setVisibleCount(2), 750);
    const t3 = window.setTimeout(() => setVisibleCount(3), 1550);

    let rafId = 0;
    const scrollStartTimer = window.setTimeout(() => {
      const el = feedRef.current;
      if (!el || userInteractedRef.current) return;

      const startTop = el.scrollTop;
      const targetTop = Math.max(0, el.scrollHeight - el.clientHeight);
      const duration = 2200;
      const startTime = performance.now();

      const step = (now: number) => {
        if (userInteractedRef.current) return;
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Cubic ease-in-out
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        el.scrollTop = startTop + (targetTop - startTop) * eased;

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          window.setTimeout(() => {
            if (!userInteractedRef.current) {
              setIsStacked(true);
            }
          }, 550);
        }
      };

      rafId = requestAnimationFrame(step);
    }, 850);

    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(scrollStartTimer);
      cancelAnimationFrame(rafId);
    };
  }, [isStacked, promoCycle]);

  const handleManualScroll = () => {
    userInteractedRef.current = true;
    const el = feedRef.current;
    if (!el || isStacked) return;
    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 16;
    if (nearBottom) {
      window.setTimeout(() => setIsStacked(true), 300);
    }
  };

  const replayPromo = () => {
    setIsStacked(false);
    setFrontCardIndex(0);
    setPromoCycle((c) => c + 1);
    if (feedRef.current) {
      feedRef.current.scrollTop = 0;
    }
  };

  // Ordered stack indices so clicking the deck cycles cards
  const orderedStack = [
    (frontCardIndex + 2) % 3, // back (+2.01deg)
    (frontCardIndex + 1) % 3, // middle (-4.03deg)
    frontCardIndex, // front (0deg)
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden flex flex-col select-none transition-colors duration-500"
      style={{
        background: isStacked
          ? isDark
            ? 'rgb(15, 5, 6)'
            : '#FCFCED'
          : '#D58936',
        borderRadius: '32px',
      }}
    >
      <AnimatePresence mode="wait">
        {!isStacked ? (
          /* ================================================================= */
          /* PHASE 1: FULL YELLOW MOTION PROMO FEED (Scrollable inside 852px)  */
          /* ================================================================= */
          <motion.div
            key="promo-feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, y: -24 }}
            transition={{ duration: 0.3 }}
            ref={feedRef}
            onScroll={handleManualScroll}
            onWheel={() => {
              userInteractedRef.current = true;
            }}
            onTouchStart={() => {
              userInteractedRef.current = true;
            }}
            className="w-full h-full overflow-y-auto no-scrollbar p-3 flex flex-col gap-3 relative"
          >
            {/* Subtle Skip Intro chip */}
            <div className="sticky top-2 z-30 flex justify-end pointer-events-none">
              <button
                type="button"
                onClick={() => setIsStacked(true)}
                className="pointer-events-auto px-3 py-1.5 rounded-[10px] bg-[#0F0506]/85 text-[#FCFCED] border-0 cursor-pointer backdrop-blur-sm hover:bg-[#0F0506] transition-colors"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px' }}
              >
                Skip
              </button>
            </div>

            {SCOUT_POSTS.map((post, idx) => {
              const isShown = idx < visibleCount;
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 36, scale: 0.94 }}
                  animate={
                    isShown
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 36, scale: 0.94 }
                  }
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="w-full bg-[#D58936] rounded-[20px] p-3 flex flex-col gap-3 shrink-0"
                >
                  {/* Card Header: Letter Avatar + Dots */}
                  <div className="w-full flex items-center justify-between">
                    <div className="w-12 h-12 rounded-[12px] bg-[#383030] flex items-center justify-center shrink-0">
                      <span
                        className="text-[#FCFCED] leading-none"
                        style={{
                          fontFamily: "'Mona Sans Condensed', 'Mona Sans', sans-serif",
                          fontSize: '26px',
                          fontWeight: 700,
                        }}
                      >
                        {post.initial}
                      </span>
                    </div>
                    <DotsVerticalIcon />
                  </div>

                  {/* Image(s) */}
                  {post.images.length === 1 ? (
                    <div className="relative w-full aspect-square rounded-[20px] overflow-hidden">
                      <img
                        src={post.images[0]}
                        alt="Scout find"
                        className="w-full h-full object-cover block"
                      />
                      <span
                        className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md leading-none"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: '16px',
                          color: post.badgeDark ? '#0F0506' : '#FCFCED',
                        }}
                      >
                        Available
                      </span>
                    </div>
                  ) : (
                    <div className="w-full flex flex-row gap-2 overflow-x-auto no-scrollbar">
                      {post.images.map((src, i) => (
                        <div
                          key={i}
                          className="relative w-[219px] h-[219px] rounded-[20px] overflow-hidden shrink-0"
                        >
                          <img
                            src={src}
                            alt={`Scout find ${i + 1}`}
                            className="w-full h-full object-cover block"
                          />
                          <span
                            className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                            style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                          >
                            Available
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Chat Bubble */}
                  <div className="w-full bg-[#825421] rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] p-3 flex flex-col gap-3 text-[#FCFCED]">
                    <p
                      className="m-0"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: '16px',
                        lineHeight: 1.15,
                      }}
                    >
                      {post.message}
                    </p>
                    <div
                      className={`w-full flex items-center ${
                        post.tag ? 'justify-between' : 'justify-end'
                      }`}
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px' }}
                    >
                      {post.tag && <span>{post.tag}</span>}
                      <span>{post.time}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* ================================================================= */
          /* PHASE 2: RUSHED STACKED DECK + "Never hunt alone." FINAL CTA      */
          /* ================================================================= */
          <motion.div
            key="stacked-final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full p-3 flex flex-col justify-between gap-4 relative"
          >
            {/* Stacked Cards Deck (tap to cycle cards) */}
            <div className="relative w-full flex-1 min-h-0 flex items-start justify-center pt-1">
              {orderedStack.map((postIdx, layerPos) => {
                const post = SCOUT_POSTS[postIdx];
                const isFront = layerPos === 2;
                const isMiddle = layerPos === 1;
                const rotateDeg = isFront ? 0 : isMiddle ? -4.03 : 2.01;
                const translateY = isFront ? 0 : isMiddle ? 76 : 26;
                const scale = isFront ? 1 : isMiddle ? 0.94 : 0.97;

                return (
                  <motion.div
                    key={post.id}
                    initial={{ y: 180, opacity: 0, rotate: 0, scale: 0.9 }}
                    animate={{
                      y: translateY,
                      opacity: 1,
                      rotate: rotateDeg,
                      scale,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 24,
                      delay: layerPos * 0.05,
                    }}
                    onClick={() => setFrontCardIndex((i) => (i + 1) % 3)}
                    className="absolute inset-x-0 top-0 bg-[#D58936] rounded-[20px] p-3 flex flex-col gap-3 shadow-lg cursor-pointer"
                    style={{ zIndex: layerPos + 1 }}
                  >
                    <div className="w-full flex items-center justify-between">
                      <div className="w-12 h-12 rounded-[12px] bg-[#383030] flex items-center justify-center shrink-0">
                        <span
                          className="text-[#FCFCED] leading-none"
                          style={{
                            fontFamily: "'Mona Sans Condensed', 'Mona Sans', sans-serif",
                            fontSize: '26px',
                            fontWeight: 700,
                          }}
                        >
                          {post.initial}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          replayPromo();
                        }}
                        aria-label="Replay onboarding animation"
                        title="Replay feed animation"
                        className="bg-transparent border-0 p-1 cursor-pointer hover:opacity-80"
                      >
                        <DotsVerticalIcon />
                      </button>
                    </div>

                    {post.images.length === 1 ? (
                      <div className="relative w-full aspect-square max-h-[325px] rounded-[20px] overflow-hidden">
                        <img
                          src={post.images[0]}
                          alt="Scout find"
                          className="w-full h-full object-cover block"
                        />
                        <span
                          className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                          style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                        >
                          Available
                        </span>
                      </div>
                    ) : (
                      <div className="w-full flex flex-row gap-2 overflow-hidden">
                        {post.images.map((src, i) => (
                          <div
                            key={i}
                            className="relative flex-1 h-[219px] rounded-[20px] overflow-hidden"
                          >
                            <img
                              src={src}
                              alt={`Scout find ${i + 1}`}
                              className="w-full h-full object-cover block"
                            />
                            <span
                              className="absolute top-3 left-3 px-2 py-2 rounded-[8px] bg-[#383030]/20 backdrop-blur-md text-[#FCFCED] leading-none"
                              style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px' }}
                            >
                              Available
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div
                      className={`w-full rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] p-3 flex flex-col gap-3 text-[#FCFCED] ${
                        isMiddle ? 'bg-[#825421]' : isFront ? 'bg-[#825421]' : 'bg-[#383030]'
                      }`}
                    >
                      <p
                        className="m-0"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: '16px',
                          lineHeight: 1.15,
                        }}
                      >
                        {post.message}
                      </p>
                      <div
                        className={`w-full flex items-center ${
                          post.tag ? 'justify-between' : 'justify-end'
                        }`}
                        style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px' }}
                      >
                        {post.tag && <span>{post.tag}</span>}
                        <span>{post.time}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Bronze CTA Card ("Never hunt alone.") */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.12 }}
              className="w-full bg-[#D58936] rounded-[20px] p-5 flex flex-col gap-5 shrink-0 z-20 shadow-xl"
            >
              {/* Progress Indicator (Step 3 active) */}
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-3 rounded-[12px] bg-[#E7BB8A]" />
                  <div className="h-2 w-3 rounded-[12px] bg-[#E7BB8A]" />
                  <div className="h-2 w-[39px] rounded-[12px] bg-[#0F0506]" />
                </div>
                <button
                  type="button"
                  onClick={replayPromo}
                  className="px-2.5 py-1 rounded-[8px] bg-[#DC9D58] text-[#0F0506] border-0 cursor-pointer hover:brightness-95 transition-all leading-none"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px' }}
                >
                  Replay
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <h2
                  className="m-0"
                  style={{
                    fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
                    fontSize: '36px',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.75px',
                    color: '#0F0506',
                  }}
                >
                  Never hunt alone.
                </h2>
                <p
                  className="m-0"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.15,
                    color: '#0F0506',
                  }}
                >
                  Save favorite sellers, split bulk buys with neighbors, and share finds that didn’t fit your space.
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onFinish}
                className="w-full h-[56px] rounded-[12px] bg-[#0F0506] text-[#FCFCED] border-0 cursor-pointer flex items-center justify-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity"
                style={{
                  fontFamily: "'Arimo', sans-serif",
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: '16px',
                }}
              >
                Start hunting
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
