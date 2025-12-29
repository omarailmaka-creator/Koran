import React, { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tasbih: React.FC = () => {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);

  const increment = () => {
    setCount((prev) => prev + 1);
    // Optional: Add vibration on mobile if supported
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const reset = () => setCount(0);

  const progress = Math.min((count / target) * 100, 100);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 pb-20">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-emerald-900 mb-2">Tasbih Counter</h1>
        <p className="text-gray-500">Keep track of your Dhikr</p>
      </div>

      {/* Counter Display */}
      <div className="relative mb-12">
        {/* Circular Progress Background */}
        <svg className="w-64 h-64 transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-100"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={2 * Math.PI * 120}
            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
            className="text-emerald-500 transition-all duration-300 ease-out"
            strokeLinecap="round"
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-bold text-gray-800 tabular-nums">
            {count}
          </span>
          <span className="text-sm text-gray-400 mt-2 font-medium uppercase tracking-wider">
            Target: {target}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-6 w-full max-w-xs">
        <button
          onClick={increment}
          className="w-full h-20 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center transition-all transform active:scale-95"
        >
          <Plus className="w-8 h-8" />
          <span className="ml-2 text-xl font-semibold">Count</span>
        </button>

        <div className="flex gap-4 w-full">
          <button
            onClick={reset}
            className="flex-1 py-3 px-4 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          
          <select
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="flex-1 py-3 px-4 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="33">33</option>
            <option value="99">99</option>
            <option value="100">100</option>
            <option value="1000">1000</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Tasbih;
