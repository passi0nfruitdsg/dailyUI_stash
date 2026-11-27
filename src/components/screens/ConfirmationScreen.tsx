import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CloseIcon,
  CameraIcon,
  PinIcon,
  FlameIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '../Icons';

interface ConfirmationScreenProps {
  onClose: () => void;
  onSetUpFilters?: () => void;
  onBrowseMap?: () => void;
  isDark?: boolean;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  onClose,
  onSetUpFilters: _onSetUpFilters,
  onBrowseMap: _onBrowseMap,
  isDark = false,
}) => {
  const [lookbookExpanded, setLookbookExpanded] = useState(false);
  const [primaryPressed, setPrimaryPressed] = useState(false);
  const [secondaryPressed, setSecondaryPressed] = useState(false);

  return (
    <div
      className="w-full h-full relative box-border overflow-y-auto no-scrollbar flex flex-col justify-end items-start select-none transition-colors duration-300"
      style={{
        background: isDark ? 'rgb(15, 5, 6)' : 'rgb(254, 254, 248)',
        borderRadius: '32px',
        gap: '40px',
        padding: '20px',
      }}
    >
      {/* Child 1: Top Bar with Close X (flex-1 spacer pinning X to the top) */}
      <div
        className="w-full min-w-0 flex-1 min-h-[136px] bg-transparent flex flex-row justify-end items-start"
        style={{ gap: '10px' }}
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          type="button"
          aria-label="Close"
          className="border-none bg-transparent cursor-pointer p-0 m-0 flex items-center justify-center shrink-0 select-none"
          style={{ width: '24px', height: '24px' }}
        >
          <CloseIcon stroke={isDark ? '#FCFCED' : '#0F0506'} />
        </motion.button>
      </div>

      {/* Child 2: Header text: "You’re in!" (min-height: 92px, gap: 12px) */}
      <div
        className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start shrink-0"
        style={{ gap: '12px' }}
      >
        <div className="w-full min-w-0">
          <h1
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
              lineHeight: '1',
              letterSpacing: '-0.75px',
              fontSize: '48px',
              fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
              fontWeight: 700,
              color: isDark ? 'rgb(252, 252, 237)' : 'rgb(28, 25, 23)',
            }}
          >
            You’re in!
          </h1>
        </div>
        <div className="w-full min-w-0">
          <p
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
              lineHeight: '1.25',
              fontSize: '16px',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              color: isDark ? 'rgb(252, 252, 237)' : 'rgb(87, 83, 78)',
            }}
          >
            We just sent a quick confirmation link to your inbox. Tap it whenever you get a second.
          </p>
        </div>
      </div>

      {/* Child 3: "What’s Next?" section (min-height: 192px, gap: 20px) */}
      <div
        className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start shrink-0"
        style={{ gap: '20px' }}
      >
        <div className="w-full min-w-0">
          <h2
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
              lineHeight: '1',
              letterSpacing: '-0.75px',
              fontSize: '24px',
              fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
              fontWeight: 700,
              color: isDark ? 'rgb(176, 176, 166)' : 'rgb(28, 25, 23)',
            }}
          >
            What’s Next?
          </h2>
        </div>

        <div
          className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
          style={{ gap: '12px' }}
        >
          {/* Card 1: Thursday Night Lookbook with Accordion */}
          <div
            className="w-full min-w-0 overflow-hidden flex flex-col justify-start items-start box-border"
            style={{ gap: '8px' }}
          >
            {/* Header pill button */}
            <div
              onClick={() => setLookbookExpanded(!lookbookExpanded)}
              className="w-full min-w-0 cursor-pointer select-none overflow-hidden flex flex-row items-center justify-between box-border transition-colors duration-200"
              style={{
                background: lookbookExpanded
                  ? (isDark ? 'rgb(56, 48, 48)' : 'rgb(200, 190, 185)')
                  : (isDark ? 'rgb(34, 25, 26)' : 'rgb(246, 236, 230)'),
                borderRadius: '12px',
                padding: '12px',
                minHeight: lookbookExpanded ? '44px' : '72px',
                gap: '12px',
              }}
            >
              <div className="flex flex-row items-center gap-3 min-w-0 flex-1">
                <div
                  className="flex items-center justify-center shrink-0 transition-all"
                  style={{
                    background: lookbookExpanded
                      ? (isDark ? 'rgb(70, 60, 60)' : 'rgb(241, 241, 236)')
                      : (isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)'),
                    borderRadius: '8px',
                    width: lookbookExpanded ? '24px' : '40px',
                    height: lookbookExpanded ? '24px' : '40px',
                    padding: lookbookExpanded ? '4px' : '8px',
                  }}
                >
                  <CameraIcon
                    className="w-full h-full block"
                    stroke={lookbookExpanded
                      ? (isDark ? '#FCFCED' : '#69140E')
                      : (isDark ? '#E7E6E6' : '#69140E')}
                  />
                </div>

                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <p
                    style={{
                      margin: 0,
                      padding: 0,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      textAlign: 'left',
                      lineHeight: '1',
                      fontSize: '16px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: lookbookExpanded
                        ? (isDark ? 'rgb(252, 252, 237)' : 'rgb(116, 110, 111)')
                        : (isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)'),
                    }}
                  >
                    Thursday Night Lookbook
                  </p>
                  {!lookbookExpanded && (
                    <p
                      style={{
                        margin: '4px 0 0 0',
                        padding: 0,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        textAlign: 'left',
                        lineHeight: '1.2',
                        fontSize: '12px',
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        color: 'rgb(157, 153, 153)',
                      }}
                    >
                      Weekend preview catalogs go live with estimated tag pricing.
                    </p>
                  )}
                </div>
              </div>

              {/* Arrow toggle */}
              <div className="w-4 h-4 flex items-center justify-center shrink-0">
                {lookbookExpanded ? (
                  <ChevronUpIcon stroke={isDark ? '#FCFCED' : '#0F0506'} />
                ) : (
                  <ChevronDownIcon stroke={isDark ? '#FCFCED' : '#0F0506'} />
                )}
              </div>
            </div>

            {/* Expandable catalog drawer */}
            <AnimatePresence>
              {lookbookExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -4 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="w-full overflow-hidden"
                >
                  <div
                    className="w-full rounded-[12px] p-3 flex flex-col gap-2 box-border"
                    style={{
                      background: isDark ? 'rgb(34, 25, 26)' : 'rgb(246, 236, 230)',
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: '11px',
                        fontFamily: "'Jost', sans-serif",
                        color: isDark ? 'rgb(213, 137, 54)' : 'rgb(105, 20, 14)',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                      }}
                    >
                      DROPS THURSDAYS AT 8:00 PM EST
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '12px',
                        fontFamily: "'Jost', sans-serif",
                        color: isDark ? 'rgb(231, 230, 230)' : 'rgb(15, 5, 6)',
                        lineHeight: '1.4',
                      }}
                    >
                      Curated preview of 350+ authenticated pieces, archival vintage fashion, and rare design pieces before public drop Saturday.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Card 2: Your starting radius */}
          <div
            className="w-full min-w-0 overflow-hidden flex flex-col justify-start items-start box-border"
            style={{
              background: isDark ? 'rgb(34, 25, 26)' : 'rgb(246, 236, 230)',
              borderRadius: '12px',
              gap: '12px',
              padding: '12px',
            }}
          >
            <div
              className="w-full min-w-0 bg-transparent flex flex-row justify-start items-start"
              style={{ borderRadius: '12px', gap: '12px' }}
            >
              <div
                className="flex flex-row items-center justify-start shrink-0"
                style={{
                  background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                  borderRadius: '8px',
                  gap: '10px',
                  padding: '8px',
                }}
              >
                <div style={{ width: '24px', height: '24px' }} className="flex items-center justify-center shrink-0">
                  <PinIcon stroke={isDark ? '#E7E6E6' : '#69140E'} />
                </div>
              </div>
              <div
                className="flex-1 min-w-0 bg-transparent flex flex-row justify-between items-start"
                style={{ gap: '8px' }}
              >
                <div
                  className="flex-1 min-w-0 bg-transparent flex flex-col justify-center items-start"
                  style={{ gap: '8px' }}
                >
                  <p
                    style={{
                      margin: 0,
                      padding: 0,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      textAlign: 'left',
                      lineHeight: '1',
                      fontSize: '16px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)',
                    }}
                  >
                    Your starting radius
                  </p>
                  <p
                    style={{
                      margin: 0,
                      padding: 0,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      textAlign: 'left',
                      lineHeight: '1',
                      fontSize: '12px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: 'rgb(157, 153, 153)',
                    }}
                  >
                    Set to 10 miles from your area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Child 4: "Near you?" Section (min-height: 112px, gap: 20px) */}
      <div
        className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start shrink-0"
        style={{ gap: '20px' }}
      >
        <div className="w-full min-w-0">
          <h2
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
              lineHeight: '1',
              letterSpacing: '-0.75px',
              fontSize: '24px',
              fontFamily: "'Mona Sans Condensed', 'Mona Sans', 'Arial Narrow', sans-serif",
              fontWeight: 700,
              color: isDark ? 'rgb(176, 176, 166)' : 'rgb(28, 25, 23)',
            }}
          >
            Near you?
          </h2>
        </div>

        <div
          className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
          style={{ gap: '12px' }}
        >
          {/* Near You Item 1: Wicker Park Estate */}
          <div
            className="w-full min-w-0 overflow-hidden flex flex-row items-center box-border"
            style={{
              background: isDark ? 'rgb(34, 25, 26)' : 'rgb(246, 236, 230)',
              borderRadius: '12px',
              gap: '8px',
              padding: '12px',
              minHeight: '68px',
            }}
          >
            <div
              className="flex flex-row items-center justify-center shrink-0"
              style={{
                background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                padding: '8px',
              }}
            >
              <div style={{ width: '24px', height: '24px' }} className="flex items-center justify-center shrink-0">
                <FlameIcon stroke={isDark ? '#E7E6E6' : '#69140E'} />
              </div>
            </div>
            <div
              className="flex-1 min-w-0 bg-transparent flex flex-col justify-start items-start"
              style={{ gap: '8px' }}
            >
              <p
                style={{
                  margin: 0,
                  padding: 0,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  textAlign: 'left',
                  lineHeight: '1',
                  fontSize: '16px',
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 400,
                  color: isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)',
                }}
              >
                Wicker Park Estate
              </p>
              <div className="flex flex-row items-center gap-1">
                <div
                  className="flex items-center justify-center"
                  style={{
                    background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: 'rgb(157, 153, 153)',
                      lineHeight: '1',
                    }}
                  >
                    14 sales this weekend.
                  </span>
                </div>
                <div
                  className="flex items-center justify-center"
                  style={{
                    background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: 'rgb(157, 153, 153)',
                      lineHeight: '1',
                    }}
                  >
                    1.4 miles away
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Child 5: Bottom Action Buttons (min-height: 120px, gap: 8px) */}
      <div
        className="w-full min-w-0 flex flex-col items-start shrink-0"
        style={{ gap: '8px' }}
      >
        {/* Primary Button: Set Up Your Search Filters */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onPointerDown={() => setPrimaryPressed(true)}
          onPointerUp={() => setPrimaryPressed(false)}
          onPointerCancel={() => setPrimaryPressed(false)}
          type="button"
          className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
          style={{
            background: primaryPressed ? 'rgb(189, 121, 48)' : 'rgb(213, 137, 54)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'row',
            gap: '8px',
            padding: '20px',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '56px',
          }}
        >
          <span
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'center',
              lineHeight: '16px',
              fontSize: '16px',
              fontFamily: "'Arimo', sans-serif",
              fontWeight: 400,
              color: primaryPressed ? 'rgb(231, 187, 138)' : 'rgb(15, 5, 6)',
            }}
          >
            Set Up Your Search Filters
          </span>
        </motion.button>

        {/* Secondary Button: Browse This Weekend’s Map */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onPointerDown={() => setSecondaryPressed(true)}
          onPointerUp={() => setSecondaryPressed(false)}
          onPointerCancel={() => setSecondaryPressed(false)}
          type="button"
          className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
          style={{
            background: isDark
              ? (secondaryPressed ? 'rgb(70, 60, 60)' : 'rgb(51, 43, 43)')
              : (secondaryPressed ? 'rgb(200, 190, 185)' : 'rgb(246, 236, 230)'),
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'row',
            gap: '12px',
            padding: '20px',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '56px',
          }}
        >
          <span
            style={{
              margin: 0,
              padding: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'center',
              lineHeight: '16px',
              fontSize: '16px',
              fontFamily: "'Arimo', sans-serif",
              fontWeight: 400,
              color: isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)',
            }}
          >
            Browse This Weekend’s Map
          </span>
        </motion.button>
      </div>
    </div>
  );
};
