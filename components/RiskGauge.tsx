import React from 'react';

interface RiskGaugeProps {
  score: number;
  zone: 'GREEN' | 'YELLOW' | 'RED';
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ score, zone }) => {
  // Calculate circle properties
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  let color = "text-green-500";
  if (zone === 'YELLOW') color = "text-yellow-500";
  if (zone === 'RED') color = "text-red-600";
  // Fallback based on score if zone mismatches
  if (score > 60) color = "text-red-600";
  else if (score > 30) color = "text-yellow-500";

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Background Circle */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-space-800"
          />
          {/* Progress Circle */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${color} transition-all duration-1000 ease-out drop-shadow-lg`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold font-mono ${color}`}>{score}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">SSS SCORE</span>
        </div>
      </div>
      <div className={`mt-4 px-3 py-1 rounded-full text-xs font-bold tracking-widest border ${
        zone === 'RED' ? 'bg-red-500/10 border-red-500 text-red-500' :
        zone === 'YELLOW' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' :
        'bg-green-500/10 border-green-500 text-green-500'
      }`}>
        ZONE {zone}
      </div>
    </div>
  );
};
