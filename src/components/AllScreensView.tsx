import React from 'react';
import { SplashScreen } from './screens/SplashScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { LogInScreen } from './screens/LogInScreen';
import { ConfirmationScreen } from './screens/ConfirmationScreen';

interface AllScreensViewProps {
  onSelectScreen: (screen: 'splash' | 'signup' | 'login' | 'confirmation') => void;
}

export const AllScreensView: React.FC<AllScreensViewProps> = ({ onSelectScreen }) => {
  return (
    <div className="w-full flex flex-col items-center gap-8 py-8 px-4">
      <div className="text-center max-w-xl">
        <h2 className="text-2xl font-bold text-stone-100 font-sans tracking-tight">
          All 4 Doop Frames Canvas Overview
        </h2>
        <p className="text-sm text-stone-400 mt-1">
          Exact design styles, colors, typography, and spacing from the Doop canvas. Click any frame to test interactively.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-start justify-center max-w-[1720px] mx-auto">
        {/* Frame 1 */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full px-2 text-xs font-mono text-stone-400">
            <span className="font-semibold text-stone-200">1. Splash / Sign Up</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-amber-400">rNdfX-mrgh</span>
          </div>
          <div
            onClick={() => onSelectScreen('splash')}
            className="w-[393px] h-[852px] rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10 hover:ring-amber-500/50 transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <SplashScreen
              onNavigateToSignUp={() => onSelectScreen('signup')}
            />
          </div>
        </div>

        {/* Frame 2 */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full px-2 text-xs font-mono text-stone-400">
            <span className="font-semibold text-stone-200">2. Create Account</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-amber-400">Jt9KwR9Qth</span>
          </div>
          <div
            onClick={() => onSelectScreen('signup')}
            className="w-[393px] h-[852px] rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10 hover:ring-amber-500/50 transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <SignUpScreen
              onBack={() => onSelectScreen('splash')}
              onNavigateToLogIn={() => onSelectScreen('login')}
              onSubmit={() => onSelectScreen('confirmation')}
            />
          </div>
        </div>

        {/* Frame 3 */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full px-2 text-xs font-mono text-stone-400">
            <span className="font-semibold text-stone-200">3. Welcome Back (Log In)</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-amber-400">lxc1s1sAhq</span>
          </div>
          <div
            onClick={() => onSelectScreen('login')}
            className="w-[393px] h-[852px] rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10 hover:ring-amber-500/50 transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <LogInScreen
              onBack={() => onSelectScreen('splash')}
              onNavigateToSignUp={() => onSelectScreen('signup')}
              onSubmit={() => onSelectScreen('confirmation')}
            />
          </div>
        </div>

        {/* Frame 4 */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full px-2 text-xs font-mono text-stone-400">
            <span className="font-semibold text-stone-200">4. Confirmation (You’re In!)</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-amber-400">H1jZ7aueMg</span>
          </div>
          <div
            onClick={() => onSelectScreen('confirmation')}
            className="w-[393px] h-[852px] rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10 hover:ring-amber-500/50 transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <ConfirmationScreen
              onClose={() => onSelectScreen('splash')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

