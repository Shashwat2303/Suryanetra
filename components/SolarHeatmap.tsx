import React from 'react';
import { SolarHeatmapPoint, DirectionalData } from '../types';
import { Compass, Globe } from 'lucide-react';

interface SolarHeatmapProps {
  points: SolarHeatmapPoint[];
  directionalData: DirectionalData;
}

export const SolarHeatmap: React.FC<SolarHeatmapProps> = ({ points, directionalData }) => {
  const radius = 100;
  const center = 150;

  // Find the primary source to draw the cone from
  const primarySource = points.find(p => p.is_source) || points[0];

  const getPosition = (lat: number, lon: number) => {
    const latRad = (lat * Math.PI) / 180;
    const lonRad = (lon * Math.PI) / 180;
    const x = radius * Math.cos(latRad) * Math.sin(lonRad);
    const y = -radius * Math.sin(latRad);
    const z = radius * Math.cos(latRad) * Math.cos(lonRad);
    return { cx: center + x, cy: center + y, visible: z > 0, z };
  };

  const sourcePos = primarySource ? getPosition(primarySource.latitude, primarySource.longitude) : { cx: center, cy: center, visible: true, z: 1 };

  // Calculate cone geometry
  // A simple representation: a triangle/cone extending from the source towards the viewer (Earth)
  // If earth_relative_angle is low, the cone points straight out.
  
  const coneOpacity = directionalData.is_earth_facing ? 0.4 : 0.1;
  const coneColor = directionalData.is_earth_facing ? "rgba(239, 68, 68, " : "rgba(234, 179, 8, "; // Red vs Yellow

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-[300px] h-[300px] flex items-center justify-center">
        
        {/* Glow behind sun */}
        <div className="absolute inset-0 bg-solar-500/20 blur-[50px] rounded-full" />

        <svg viewBox="0 0 300 300" className="w-full h-full relative z-10 overflow-visible">
          <defs>
            <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="70%" stopColor="#fbbf24" />
              <stop offset="90%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
            <filter id="heatGlow">
               <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
               <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
               </feMerge>
            </filter>
          </defs>

          {/* Directional Cone (Back Layer - if pointing away) */}
          {/* Simplified visual: We focus on Earth-facing visualization mainly */}

          {/* Sun Disk */}
          <circle cx={center} cy={center} r={radius} fill="url(#sunGradient)" className="drop-shadow-2xl" />
          
          {/* Grid */}
          <path d={`M ${center} ${center-radius} L ${center} ${center+radius}`} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
          <path d={`M ${center-radius} ${center} L ${center+radius} ${center}`} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
          <circle cx={center} cy={center} r={radius * 0.5} fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />

          {/* Heatmap Points */}
          {points.map((point) => {
            const pos = getPosition(point.latitude, point.longitude);
            if (!pos.visible) return null;

            return (
              <g key={point.id} className="cursor-help">
                 <circle 
                   cx={pos.cx} 
                   cy={pos.cy} 
                   r={8 + (point.intensity * 20)} 
                   fill={`rgba(220, 38, 38, ${0.4 + (point.intensity * 0.5)})`}
                   filter="url(#heatGlow)"
                   className={point.is_source ? "animate-pulse" : ""}
                 />
                 {point.is_source && (
                   <circle cx={pos.cx} cy={pos.cy} r={4} fill="white" className="animate-ping" />
                 )}
              </g>
            );
          })}

          {/* Earth-Facing Risk Cone Overlay */}
          {/* This represents the "Directional Mapping" - showing the vector towards Earth */}
          {primarySource && sourcePos.visible && (
             <g>
                <path 
                  d={`
                    M ${sourcePos.cx} ${sourcePos.cy} 
                    L 20 280 
                    L 280 280 
                    Z
                  `}
                  fill={`url(#coneGradient)`}
                  className="transition-all duration-1000"
                  style={{ opacity: directionalData.is_earth_facing ? 0.3 : 0.05 }}
                />
                <defs>
                  <linearGradient id="coneGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={directionalData.is_earth_facing ? "#ef4444" : "#eab308"} stopOpacity="0.8"/>
                    <stop offset="100%" stopColor={directionalData.is_earth_facing ? "#ef4444" : "#eab308"} stopOpacity="0"/>
                  </linearGradient>
                </defs>
             </g>
          )}

          {/* Earth Marker */}
          <foreignObject x="130" y="270" width="40" height="40">
             <div className="flex flex-col items-center justify-center text-blue-400">
                <Globe size={24} className={`animate-pulse ${directionalData.is_earth_facing ? 'text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'text-blue-400'}`} />
                <span className="text-[8px] uppercase font-bold tracking-widest bg-black/50 px-1 rounded">Earth</span>
             </div>
          </foreignObject>

        </svg>

        {/* Vector Info Overlay */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md p-2 rounded-lg border border-space-700 text-[10px] font-mono">
           <div className="flex items-center gap-2 mb-1 text-gray-400">
             <Compass size={12} /> VECTOR CALC
           </div>
           <div className="flex justify-between gap-4">
              <span>ANGLE:</span>
              <span className={directionalData.is_earth_facing ? "text-red-500 font-bold" : "text-green-500"}>
                {directionalData.earth_relative_angle.toFixed(2)}°
              </span>
           </div>
           <div className="flex justify-between gap-4">
              <span>CONE:</span>
              <span>{directionalData.impact_cone_width.toFixed(2)}°</span>
           </div>
        </div>

      </div>
      <p className="mt-2 text-xs font-mono text-solar-500 uppercase tracking-widest flex items-center gap-2">
         {directionalData.is_earth_facing ? "⚠️ EARTH-FACING TRAJECTORY CONFIRMED" : "✅ OFF-AXIS TRAJECTORY"}
      </p>
    </div>
  );
};