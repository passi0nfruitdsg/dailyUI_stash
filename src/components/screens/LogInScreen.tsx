import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BackArrowIcon, EyeIcon } from '../Icons';

interface LogInScreenProps {
  onBack: () => void;
  onNavigateToSignUp: () => void;
  onSubmit: (formData: { email: string; password: string }) => void;
  isDark?: boolean;
}

export const LogInScreen: React.FC<LogInScreenProps> = ({
  onBack,
  onNavigateToSignUp,
  onSubmit,
  isDark = false,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ctaPressed, setCtaPressed] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <div
      className="w-full h-full relative box-border overflow-hidden flex flex-col justify-start items-start select-none transition-colors duration-300"
      style={{
        background: isDark ? 'rgb(15, 5, 6)' : 'rgb(254, 254, 248)',
        borderRadius: '32px',
        gap: '40px',
        padding: '20px',
      }}
    >
      {/* Upper flex container: min-height 690px with space-between */}
      <div
        className="w-full min-w-0 flex-1 min-h-[690px] bg-transparent flex flex-col justify-between items-start"
        style={{ gap: '20px' }}
      >
        {/* Back Arrow pinned at top */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          type="button"
          aria-label="Back"
          className="border-none bg-transparent cursor-pointer p-0 m-0 flex items-center justify-center select-none shrink-0"
          style={{ width: '24px', height: '24px' }}
        >
          <BackArrowIcon stroke={isDark ? '#FCFCED' : '#0F0506'} />
        </motion.button>

        {/* Content Block: Header + Form Fields (height: ~494px) */}
        <div
          className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start shrink-0"
          style={{ gap: '20px' }}
        >
          {/* Header Typography (gap: 12px) */}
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
                Welcome Back!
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
                Fill in the details below to continue to your account
              </p>
            </div>
          </div>

          {/* Form Fields (gap: 8px) */}
          <div
            className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
            style={{ gap: '8px' }}
          >
            {/* Email Field */}
            <div
              className="w-full min-w-0 flex flex-col justify-start items-start box-border"
              style={{
                background: isDark ? 'rgb(34, 25, 26)' : 'rgb(251, 243, 235)',
                borderRadius: '12px',
                padding: '12px',
                gap: '10px',
              }}
            >
              <div
                className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
                style={{ gap: '8px' }}
              >
                <label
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
                    color: isDark ? 'rgb(252, 252, 237)' : 'rgb(87, 83, 78)',
                  }}
                >
                  Email address
                </label>
                <div
                  className="w-full min-w-0 flex flex-row items-center box-border"
                  style={{
                    background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                    borderRadius: '8px',
                    padding: '12px',
                    gap: '12px',
                    height: '36px',
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full border-none outline-none bg-transparent p-0 m-0"
                    style={{
                      fontSize: '12px',
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: isDark ? 'rgb(231, 230, 230)' : 'rgb(15, 5, 6)',
                      lineHeight: '1',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div
              className="w-full min-w-0 flex flex-col justify-start items-start box-border"
              style={{
                background: isDark ? 'rgb(34, 25, 26)' : 'rgb(251, 243, 235)',
                borderRadius: '12px',
                padding: '12px',
                gap: '10px',
              }}
            >
              <div
                className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start"
                style={{ gap: '8px' }}
              >
                <label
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
                    color: isDark ? 'rgb(252, 252, 237)' : 'rgb(87, 83, 78)',
                  }}
                >
                  Password
                </label>
                <div
                  className="w-full min-w-0 flex flex-row items-center box-border"
                  style={{ gap: '8px' }}
                >
                  <div
                    className="flex-1 min-w-0 flex flex-row items-center box-border"
                    style={{
                      background: isDark ? 'rgb(56, 48, 48)' : 'rgb(254, 254, 248)',
                      borderRadius: '8px',
                      padding: '12px',
                      gap: '12px',
                      height: '36px',
                    }}
                  >
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full border-none outline-none bg-transparent p-0 m-0"
                      style={{
                        fontSize: '12px',
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        color: isDark ? 'rgb(231, 230, 230)' : 'rgb(15, 5, 6)',
                        lineHeight: '1',
                      }}
                    />
                  </div>

                  {/* Eye Icon Toggle Button */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="border-none cursor-pointer flex items-center justify-center shrink-0 p-0"
                    style={{
                      width: '36px',
                      height: '36px',
                      background: isDark
                        ? (showPassword ? 'rgb(80, 73, 73)' : 'rgb(56, 48, 48)')
                        : (showPassword ? 'rgb(200, 190, 185)' : 'rgb(254, 254, 248)'),
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                    }}
                  >
                    <EyeIcon
                      showPassword={showPassword}
                      stroke={isDark ? '#E7E6E6' : '#383030'}
                    />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Child 2: Bottom CTA & Switch to Sign Up (min-height: 82px, gap: 12px) */}
      <div
        className="w-full min-w-0 bg-transparent flex flex-col justify-start items-start shrink-0"
        style={{ gap: '12px' }}
      >
        {/* Log in CTA */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onPointerDown={() => setCtaPressed(true)}
          onPointerUp={() => setCtaPressed(false)}
          onPointerCancel={() => setCtaPressed(false)}
          onClick={handleSubmit}
          type="button"
          className="w-full min-w-0 cursor-pointer border-none outline-none select-none transition-colors duration-150"
          style={{
            background: ctaPressed ? 'rgb(189, 121, 48)' : 'rgb(213, 137, 54)',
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
              color: ctaPressed ? 'rgb(231, 187, 138)' : 'rgb(15, 5, 6)',
            }}
          >
            Log in
          </span>
        </motion.button>

        {/* Don't have an account? Create Account */}
        <div
          className="w-full min-w-0 flex flex-row justify-center items-center"
          style={{ gap: '4px' }}
        >
          <span
            style={{
              fontSize: '14px',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              color: isDark ? 'rgb(154, 154, 145)' : 'rgb(87, 83, 78)',
            }}
          >
            Don’t have an account?
          </span>
          <button
            onClick={onNavigateToSignUp}
            type="button"
            className="bg-transparent border-none p-0 cursor-pointer underline"
            style={{
              fontSize: '14px',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 600,
              color: isDark ? 'rgb(154, 154, 145)' : 'rgb(87, 83, 78)',
            }}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};
