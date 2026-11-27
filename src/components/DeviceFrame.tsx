import React from 'react';
import { Wifi, Battery } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
  showBezel?: boolean;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  showBezel = true,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none">
      {/* Device Outer Frame */}
      <div
        className={`relative transition-all duration-300 ${
          showBezel
            ? 'p-3 bg-stone-900 rounded-[52px] shadow-[0_25px_70px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.1),0_0_0_8px_#1a1918]'
            : 'rounded-[32px] shadow-2xl ring-1 ring-black/5'
        }`}
        style={{
          width: showBezel ? '417px' : '393px',
          height: showBezel ? '876px' : '852px',
        }}
      >
        {/* Screen Viewport: Exactly 393 x 852 */}
        <div
          className="relative w-[393px] h-[852px] overflow-hidden rounded-[32px] flex flex-col"
          style={{ background: 'rgb(254, 254, 248)' }}
        >
          {/* iOS Top Status Bar */}
          {showBezel && (
            <div className="w-full h-11 px-7 pt-3 flex items-center justify-between text-stone-900 z-50 pointer-events-none select-none">
              <span className="text-[13px] font-semibold tracking-tight font-sans">
                9:41
              </span>
              {/* Dynamic Island pill */}
              <div className="w-[110px] h-[28px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-stone-800/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-blue-950/60 ring-1 ring-blue-500/20" />
              </div>
              <div className="flex items-center gap-1.5 opacity-90">
                <span className="text-[11px] font-semibold">5G</span>
                <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
                <Battery className="w-4 h-4 stroke-[2.2]" />
              </div>
            </div>
          )}

          {/* Screen Body */}
          <div className="relative w-full flex-1 min-h-0 overflow-hidden">
            {children}
          </div>

          {/* iOS Bottom Home Bar */}
          {showBezel && (
            <div className="w-full h-6 pb-2 flex items-center justify-center pointer-events-none z-50">
              <div className="w-32 h-1 bg-stone-900/30 rounded-full" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

