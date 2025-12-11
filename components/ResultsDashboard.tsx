import React from 'react';
import { SuryanetraResponse } from '../types';
import { RiskGauge } from './RiskGauge';
import { SolarHeatmap } from './SolarHeatmap';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Activity, 
  Zap, 
  Wind, 
  TrendingUp,
  ShieldAlert,
  Radio,
  Satellite,
  Database,
  BrainCircuit,
  Magnet,
  Waves,
  TriangleAlert,
  Server,
  ZapOff,
  Signal,
  Clock
} from 'lucide-react';

interface ResultsDashboardProps {
  data: SuryanetraResponse;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data }) => {
  const { 
    solar_weather_summary: summary, 
    ml_forecast_next_12h: forecast,
    physics_metrics: physics,
    directional_data: direction,
    sector_advisories: advisories,
    history_trace: history
  } = data;

  return (
    <div className="w-full max-w-7xl mx-auto animate-fade-in p-4 md:p-6 pb-20">
      
      {/* HEADER: TRAFFIC LIGHT ALERT SYSTEM (Feature 3) */}
      <div className="mb-8 border-b border-space-800 pb-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
             <div className="bg-space-800 p-2 rounded-lg border border-space-700">
               <Activity className="text-solar-500" size={28} />
             </div>
             <div>
               <h2 className="text-2xl font-bold text-white tracking-tight">SURYANETRA</h2>
               <p className="text-xs text-gray-400 font-mono tracking-widest uppercase">
                 AI Predictive Engine | Phase 2 Model
               </p>
             </div>
          </div>

          {/* Learning Engine Status */}
          <div className="flex items-center gap-3 px-4 py-2 bg-indigo-900/20 border border-indigo-500/30 rounded-full">
             <BrainCircuit size={16} className="text-indigo-400 animate-pulse" />
             <div className="flex flex-col">
               <span className="text-[10px] text-indigo-300 font-bold uppercase">Auto-Adaptive Learning</span>
               <span className="text-[10px] text-gray-400">{forecast.learning_status}</span>
             </div>
          </div>
        </div>

        {/* TRAFFIC LIGHT STATUS CARD */}
        <div className={`mt-6 w-full p-6 rounded-2xl border-2 flex flex-col md:flex-row items-center justify-between relative overflow-hidden ${
          summary.zone === 'RED' ? 'bg-red-950/40 border-red-600 shadow-[0_0_40px_rgba(220,38,38,0.3)]' :
          summary.zone === 'YELLOW' ? 'bg-yellow-950/40 border-yellow-500' :
          'bg-green-950/40 border-green-500'
        }`}>
           {/* Background Pulse Animation for Red */}
           {summary.zone === 'RED' && <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />}

           <div className="flex items-center gap-6 z-10">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${
                summary.zone === 'RED' ? 'bg-red-600 border-red-400 text-white animate-bounce shadow-[0_0_20px_rgba(220,38,38,0.8)]' :
                summary.zone === 'YELLOW' ? 'bg-yellow-500 border-yellow-300 text-black' :
                'bg-green-500 border-green-300 text-white'
              }`}>
                <TriangleAlert size={40} />
              </div>
              <div>
                <h3 className={`text-3xl font-black tracking-widest uppercase ${
                  summary.zone === 'RED' ? 'text-red-500' :
                  summary.zone === 'YELLOW' ? 'text-yellow-400' :
                  'text-green-400'
                }`}>
                  STATUS: {summary.zone}
                </h3>
                <p className="text-lg text-gray-200 font-medium mt-1">
                  {summary.zone === 'RED' ? 'CRITICAL ALERT: PRE-ERUPTION SIGNATURE DETECTED' :
                   summary.zone === 'YELLOW' ? 'WARNING: ELEVATED SOLAR TURBULENCE' :
                   'SYSTEM NOMINAL: STABLE SOLAR WIND'}
                </p>
              </div>
           </div>
           
           <div className="hidden md:flex flex-col items-end z-10 text-right">
             <div className="text-xs text-gray-400 uppercase font-mono mb-1">AI Calculated Probability</div>
             <div className="text-4xl font-mono font-bold text-white mb-2">{(summary.cme_probability * 100).toFixed(1)}%</div>
             
             {/* IMPACT ETA TIMER */}
             <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10">
                <Clock size={14} className={summary.zone === 'RED' ? 'text-red-400 animate-pulse' : 'text-gray-400'} />
                <span className="text-xs font-mono font-bold text-gray-200">
                  IMPACT: <span className={summary.zone === 'RED' ? 'text-red-400' : 'text-white'}>{forecast.impact_eta}</span>
                </span>
             </div>
             <div className="text-xs text-solar-500 mt-1 font-mono">CONFIDENCE: {(forecast.confidence * 100).toFixed(0)}%</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* COLUMN 1: VISUALIZATION & HEATMAP (Feature 2 & 5) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-space-900 border border-space-800 rounded-2xl p-6 shadow-xl flex flex-col items-center relative overflow-hidden">
             <div className="w-full flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                  <Magnet size={14} /> Dynamic Risk Heatmap
                </span>
             </div>
             <SolarHeatmap points={data.solar_heatmap} directionalData={direction} />
             <div className="mt-4 w-full grid grid-cols-2 gap-2">
               <div className="bg-space-950 p-2 rounded border border-space-800 text-center">
                 <span className="text-[10px] text-gray-500 block">EARTH ANGLE</span>
                 <span className="text-sm font-mono font-bold text-white">{direction.earth_relative_angle.toFixed(2)}°</span>
               </div>
               <div className="bg-space-950 p-2 rounded border border-space-800 text-center">
                 <span className="text-[10px] text-gray-500 block">IMPACT CONE</span>
                 <span className="text-sm font-mono font-bold text-white">{direction.impact_cone_width.toFixed(2)}°</span>
               </div>
             </div>
          </div>

          <div className="bg-space-900 border border-space-800 rounded-2xl p-6 shadow-xl">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
               <Zap size={14} /> Physics Core
             </h3>
             <div className="space-y-4">
               <PhysicsItem 
                 label="Magnetic Stress" 
                 value={physics.magnetic_stress_index.toFixed(1)} 
                 unit="/ 100"
                 barColor={physics.magnetic_stress_index > 70 ? 'bg-red-500' : 'bg-blue-500'}
                 width={`${physics.magnetic_stress_index}%`} 
               />
               <PhysicsItem 
                 label="Flare Potential" 
                 value={physics.flare_energy_potential} 
                 unit=""
                 barColor="bg-purple-500"
                 width="75%" 
               />
             </div>
          </div>
        </div>

        {/* COLUMN 2: ANALYTICS & TIME SERIES (Feature 1 - Anomaly Detection) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Time Series Chart */}
          <div className="bg-space-900 border border-space-800 rounded-2xl p-6 shadow-xl min-h-[300px] flex flex-col">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp size={14} /> Particle Flux Trends
                </h3>
                <span className="text-[10px] text-gray-500 bg-space-950 px-2 py-1 rounded">Last 12 Hours</span>
             </div>
             
             <div className="flex-grow w-full h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={history}>
                   <defs>
                     <linearGradient id="colorFlux" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                     </linearGradient>
                     <linearGradient id="colorMag" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="#2d2d45" vertical={false} />
                   <XAxis dataKey="time" tick={{fontSize: 10, fill: '#6b7280'}} axisLine={false} tickLine={false} />
                   <YAxis hide />
                   <Tooltip 
                     contentStyle={{backgroundColor: '#0a0a0f', borderColor: '#2d2d45', fontSize: '12px'}} 
                     itemStyle={{color: '#fff'}}
                     formatter={(value: number, name: string) => {
                       if (name === 'proton_flux') return [`${value} p/cm²s`, 'Proton Flux'];
                       if (name === 'magnetic_flux') return [`${value} nT`, 'Magnetic Flux'];
                       return [value, name];
                     }}
                     labelFormatter={(label) => `Time: ${label}`}
                   />
                   <Area type="monotone" dataKey="proton_flux" stackId="1" stroke="#f59e0b" fill="url(#colorFlux)" strokeWidth={2} />
                   <Area type="monotone" dataKey="magnetic_flux" stackId="2" stroke="#3b82f6" fill="url(#colorMag)" strokeWidth={2} />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
             <p className="text-[10px] text-gray-500 mt-2 text-center">
               Visualizing gradients in Proton Flux (Orange) vs Magnetic Shear (Blue). Spikes indicate pre-CME events.
             </p>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 gap-4">
             <TelemetryCard label="Solar Wind" value={summary.solar_wind_speed} sub="km/s" icon={<Wind size={14}/>} />
             <TelemetryCard label="X-Ray Flux" value={summary.xray_flux_wm2} sub="W/m²" icon={<Waves size={14}/>} />
             <TelemetryCard label="Proton Flux" value={summary.proton_flux_pfu} sub="pfu" icon={<Radio size={14}/>} />
             <TelemetryCard label="IMF Bz" value={summary.bz_imf} sub="nT" icon={<Magnet size={14}/>} />
          </div>

        </div>

        {/* COLUMN 3: SECTOR ADVISORIES (Feature 4) */}
        <div className="lg:col-span-3 space-y-6">
           
           <div className="bg-space-900 border border-space-800 rounded-2xl p-6 shadow-xl h-full">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldAlert size={14} /> Sector Advisories
              </h3>
              <div className="space-y-4">
                {advisories.map((advisory, idx) => {
                  let Icon = Satellite;
                  if (advisory.sector === 'Power Grids') Icon = ZapOff;
                  if (advisory.sector === 'Communication Networks') Icon = Signal;
                  
                  return (
                    <div key={idx} className={`p-3 rounded-xl border transition-all ${
                      advisory.status === 'Critical' ? 'bg-red-950/30 border-red-900/50' :
                      advisory.status === 'Warning' ? 'bg-yellow-950/30 border-yellow-900/50' :
                      'bg-space-950 border-space-800'
                    }`}>
                      <div className="flex justify-between items-center mb-2">
                         <div className="flex items-center gap-2">
                            <Icon size={14} className="text-gray-400"/>
                            <span className="text-xs font-bold text-gray-200">{advisory.sector}</span>
                         </div>
                         <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                           advisory.status === 'Critical' ? 'bg-red-500 text-white animate-pulse' :
                           advisory.status === 'Warning' ? 'bg-yellow-500 text-black' :
                           'bg-green-500/20 text-green-500'
                         }`}>
                           {advisory.status}
                         </span>
                      </div>
                      <p className="text-[10px] font-mono text-solar-500 mb-1 uppercase">Protocol: {advisory.action_protocol}</p>
                      <p className="text-[10px] text-gray-400 leading-tight">{advisory.details}</p>
                    </div>
                  );
                })}
              </div>
           </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap gap-4 text-[10px] text-gray-600 font-mono uppercase tracking-widest justify-center">
         <span className="flex items-center gap-1"><Server size={10} /> LIVE FEED: SWIS-ASPEX (Aditya-L1) | SDO-HMI (NASA)</span>
         <span className="flex items-center gap-1"><Database size={10} /> PHASE 5 DEMO MODE</span>
      </div>

    </div>
  );
};

const PhysicsItem = ({ label, value, unit, barColor, width }: { label: string, value: string, unit: string, barColor: string, width: string }) => (
  <div>
    <div className="flex justify-between items-end mb-1">
       <span className="text-[11px] text-gray-400">{label}</span>
       <span className="text-xs font-mono font-bold text-white">{value} <span className="text-[10px] text-gray-500 font-normal">{unit}</span></span>
    </div>
    <div className="h-1.5 w-full bg-space-950 rounded-full overflow-hidden">
       <div className={`h-full ${barColor} transition-all duration-1000`} style={{ width }} />
    </div>
  </div>
);

const TelemetryCard = ({ label, value, sub, icon }: { label: string, value: string, sub: string, icon?: React.ReactNode }) => (
  <div className="p-3 bg-space-950 rounded-xl border border-space-800 flex flex-col justify-between h-20">
    <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1.5">
      {icon} {label}
    </p>
    <div>
      <span className="text-lg font-mono font-medium text-white block leading-none">{value}</span>
      <span className="text-[9px] text-gray-600 font-mono">{sub}</span>
    </div>
  </div>
);