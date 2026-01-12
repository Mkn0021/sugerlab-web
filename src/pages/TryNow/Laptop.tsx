import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { zoomFadeInAnimation } from '@/styles/Animations';

interface LaptopProps {
  children?: React.ReactNode;
  className?: string;
}

export const Laptop: React.FC<LaptopProps> = ({ children, className }) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={zoomFadeInAnimation}
      className={cn('mx-auto w-[80%] px-6 py-8', className)}
    >
      {/* Screen */}
      <div className="relative mx-auto w-4/5">
        {/* Screen frame */}
        <div className="relative rounded-t-lg bg-black overflow-hidden border border-neutral-600 shadow-lg shadow-gray-400/50 dark:shadow-gray-800/50">
          {/* Viewport - Dynamic */}
          <div className="p-4 bg-neutral-900 overflow-hidden cursor-pointer transition-all duration-3000 ease-out-out group shadow-inner shadow-black/10 dark:shadow-black/30">
            <div className="relative w-full h-full overflow-hidden max-h-[540px]">
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard with tilt */}
      <div className="relative w-full perspective-distant">
        <div className="rotate-x-70 preserve-3d origin-top scale-x-80 group">
          <Keyboard />
        </div>
      </div>

      {/* Base */}
      <div className="relative w-full -mt-53.5 scale-x-104">
        <div className="relative h-3 rounded-b-2xl bg-linear-to-b from-gray-200 via-gray-300 via-56% to-transparent shadow-2xl shadow-black/10 dark:shadow-black/30">
          {/* Shimmer effect */}
          <div className="absolute top-0 h-1/2 w-full bg-linear-to-r from-black/50 via-0.5% via-black/40 via-3.3% via-15% via-96.7% via-99.5% to-black/50" />
        </div>
      </div>

      {/* Notch */}
      <div className="relative mx-auto -mt-3 w-1/7 z-10 rounded-b-lg bg-gray-300 shadow-inner shadow-black/10 dark:shadow-black/20">
        <div className="h-2.5" />
      </div>
    </motion.div>
  );
};

// Keyboard Component
export const Keyboard: React.FC<{ className?: string }> = ({ className }) => {
  const keys = [
    [
      'esc',
      'F1',
      'F2',
      'F3',
      'F4',
      'F5',
      'F6',
      'F7',
      'F8',
      'F9',
      'F10',
      'F11',
      'F12',
      'del',
    ],
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'delete'],
    ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'return'],
    ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
    ['fn', 'ctrl', 'alt', 'cmd', 'space', 'cmd', 'alt', '←', '↑↓', '→'],
  ];

  const getKeyWidth = (key: string) => {
    if (key === 'space') return 'w-96';
    if (key === 'delete' || key === 'return') return 'w-40';
    if (key === 'tab' || key === 'caps') return 'w-28';
    if (key === 'shift') return 'w-48';
    if (key === 'cmd' || key === 'alt' || key === 'ctrl' || key === 'fn')
      return 'w-24';
    return 'w-20';
  };

  return (
    <div
      className={`relative bg-linear-to-b from-gray-200 via-gray-300 to-gray-400 rounded-lg rounded-b-2xl${className || ''}`}
    >
      {/* Keyboard grid */}
      <div className="space-y-1.5 px-12 py-4">
        {keys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-between gap-1">
            {row.map((key, keyIndex) => (
              <div
                key={keyIndex}
                className={`${getKeyWidth(key)} h-7 bg-linear-to-b from-gray-50 to-gray-200 rounded shadow-sm border border-gray-300 flex items-center justify-center text-xs font-medium text-gray-700 hover:from-gray-100 hover:to-gray-300 transition-all`}
              >
                {key === 'space' ? '' : key}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Trackpad */}
      <div className="mt-3 mx-auto w-64 h-16 bg-linear-to-b from-gray-100 to-gray-200 rounded-lg border border-gray-300 shadow-inner" />
    </div>
  );
};
