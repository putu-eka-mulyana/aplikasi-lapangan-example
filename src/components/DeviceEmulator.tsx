import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, Smartphone } from 'lucide-react';

interface DeviceEmulatorProps {
  children: React.ReactNode;
}

export default function DeviceEmulator({ children }: DeviceEmulatorProps) {
  const [time, setTime] = useState('02:05');

  useEffect(() => {
    // Show a real updating clock starting from system local time
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const strHours = hours < 10 ? `0${hours}` : `${hours}`;
      const strMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
      setTime(`${strHours}:${strMinutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="phone-wrapper" className="relative mx-auto flex flex-col items-center">
      {/* Outer Phone Case Shadow */}
      <div className="relative w-[385px] h-[812px] bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-800 flex flex-col overflow-hidden">
        
        {/* Dynamic Island / Speaker Notch */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-center">
          <div className="w-3 h-3 bg-slate-950 rounded-full ml-auto mr-4 border border-slate-800"></div>
          <div className="w-12 h-1 bg-slate-900 rounded-full mr-auto"></div>
        </div>

        {/* Home Indicator Bottom Bar */}
        <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-50 pointer-events-none"></div>

        {/* Phone Content Screen Container */}
        <div className="relative w-full h-full bg-slate-950 rounded-[38px] overflow-hidden flex flex-col select-none border border-slate-950">
          
          {/* Status Bar */}
          <div className="bg-slate-950 text-white text-xs px-6 pt-3 pb-1 flex justify-between items-center z-40 select-none">
            <span className="font-semibold tracking-tight text-[11px] ml-1">{time}</span>
            <div className="flex items-center space-x-1.5">
              <Signal className="w-3 h-3 fill-current text-white" />
              <span className="text-[9px] font-bold tracking-widest text-emerald-400">LTE</span>
              <Wifi className="w-3 h-3 text-white" />
              <div className="flex items-center space-x-0.5">
                <Battery className="w-4 h-4 text-white" />
                <span className="text-[9px] font-medium">85%</span>
              </div>
            </div>
          </div>

          {/* Screen Content Wrapper */}
          <div className="flex-1 overflow-y-auto flex flex-col relative bg-slate-950">
            {children}
          </div>
          
        </div>
      </div>

      {/* Subtle phone shadow on the table */}
      <div className="w-[360px] h-4 bg-slate-950/20 rounded-full filter blur-md mt-4"></div>
    </div>
  );
}
