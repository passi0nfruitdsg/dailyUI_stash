import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AppleIcon, GoogleIcon } from '../Icons';

interface SplashScreenProps {
  onNavigateToSignUp: () => void;
  onSocialAuth?: (provider: 'apple' | 'google') => void;
  isDark?: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onNavigateToSignUp,
  onSocialAuth,
  isDark = false,
}) => {
  const [applePressed, setApplePressed] = useState(false);
  const [googlePressed, setGooglePressed] = useState(false);
  const [ctaPressed, setCtaPressed] = useState(false);

  // Light mode: normal rgb(246, 236, 230), tap rgb(200, 190, 185)
  // Dark mode: normal rgb(51, 43, 43), tap rgb(70, 60, 60)
  const getSocialBg = (pressed: boolean) => {
    if (isDark) {
      return pressed ? 'rgb(70, 60, 60)' : 'rgb(51, 43, 43)';
    }
    return pressed ? 'rgb(200, 190, 185)' : 'rgb(246, 236, 230)';
  };

  const socialTextColor = isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)';

  return (
    <div
      className="w-full h-full relative box-border overflow-hidden flex flex-col justify-start items-start select-none transition-colors duration-300"
      style={{
        background: isDark ? 'rgb(9, 3, 4)' : 'rgb(254, 254, 248)',
        borderRadius: '32px',
        gap: '20px',
        padding: '20px',
      }}
    >
      {/* Upper flex area bottom-aligned (height: 736px in Doop canvas) */}
      <div
        className="w-full min-w-0 flex-1 min-h-0 bg-transparent flex flex-col justify-end items-start"
        style={{ gap: '20px' }}
      >
        <div
          className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
          style={{ gap: '20px' }}
        >
          {/* Header Typography */}
          <div
            className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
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
                Create your account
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
                  lineHeight: '1',
                  fontSize: '20px',
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  color: isDark ? 'rgb(252, 252, 237)' : 'rgb(15, 5, 6)',
                }}
              >
                Free to browse. We only ask for what we actually need.
              </p>
            </div>
          </div>

          {/* Social Auth Buttons */}
          <div
            className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
            style={{ gap: '8px' }}
          >
            {/* Continue with Apple */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onPointerDown={() => setApplePressed(true)}
              onPointerUp={() => setApplePressed(false)}
              onPointerCancel={() => setApplePressed(false)}
              onClick={() => onSocialAuth?.('apple')}
              type="button"
              className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
              style={{
                background: getSocialBg(applePressed),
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
              <AppleIcon fill={isDark ? '#FCFCED' : '#0F0506'} />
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
                  color: socialTextColor,
                }}
              >
                Continue with Apple
              </span>
            </motion.button>

            {/* Continue with Google */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onPointerDown={() => setGooglePressed(true)}
              onPointerUp={() => setGooglePressed(false)}
              onPointerCancel={() => setGooglePressed(false)}
              onClick={() => onSocialAuth?.('google')}
              type="button"
              className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
              style={{
                background: getSocialBg(googlePressed),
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
              <GoogleIcon />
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
                  color: socialTextColor,
                }}
              >
                Continue with Google
              </span>
            </motion.button>
          </div>

          {/* Indicator bar: 151px wide pill */}
          <div
            className="w-full min-w-0 bg-transparent flex flex-col justify-start items-center"
            style={{ minHeight: '4px', gap: '10px' }}
          >
            <div
              style={{
                width: '151px',
                height: '4px',
                background: 'rgb(231, 230, 230)',
                borderRadius: '12px',
              }}
            />
          </div>
        </div>
      </div>

      {/* Sign Up with Email CTA button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onPointerDown={() => setCtaPressed(true)}
        onPointerUp={() => setCtaPressed(false)}
        onPointerCancel={() => setCtaPressed(false)}
        onClick={onNavigateToSignUp}
        type="button"
        className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
        style={{
          background: ctaPressed ? 'rgb(189, 121, 48)' : 'rgb(213, 137, 54)',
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
            color: ctaPressed ? 'rgb(231, 187, 138)' : 'rgb(15, 5, 6)',
          }}
        >
          Sign Up with Email
        </span>
      </motion.button>
    </div>
  );
};
