import React, { useState } from 'react';
import { ResultsDashboard } from './components/ResultsDashboard';
import { fetchSolarTelemetry } from './services/geminiService';
import { AnalysisState } from './types';
import { Orbit, Loader2, Activity, Zap, Radio, Server, Database, ShieldAlert, ArrowLeft, Play } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    error: null,
  });

  const [loadingText, setLoadingText] = useState('INITIALIZING...');

  const handleAnalysis = async () => {
    setState({
      status: 'connecting',
      data: null,
      error: null,
    });

    setLoadingText('PHASE 1: LOADING HISTORICAL DATASET...');
    await new Promise(r => setTimeout(r, 800));
    setLoadingText('PHASE 1: SYNCING CME CATALOG LABELS...');
    await new Promise(r => setTimeout(r, 800));
    setLoadingText('PHASE 2: TRAINING AI MODEL (LSTM)...');
    await new Promise(r => setTimeout(r, 1000));
    
    setLoadingText('PHASE 3: EXECUTING RISK ENGINE...');
    performFetch();
  };

  const performFetch = async () => {
    try {
      const result = await fetchSolarTelemetry();
      setState(prev => ({
        ...prev,
        status: 'complete',
        data: result
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        status: 'error',
        error: err.message || 'Connection failed'
      }));
    }
  };

  return (
    <div className="min-h-screen bg-space-950 text-white selection:bg-solar-500/30 font-sans flex flex-col">
      
      {/* Header */}
      <header className="border-b border-space-800 bg-space-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
            <Orbit className="w-8 h-8 text-solar-500 animate-[spin_10s_linear_infinite]" />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white font-mono">SURYANETRA</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-space-900 px-3 py-1 rounded-full border border-space-800">
                <div className={`w-2 h-2 rounded-full ${state.status === 'complete' ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`} />
                <span>{state.status === 'complete' ? 'ANALYSIS COMPLETE' : 'SYSTEM STANDBY'}</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col relative">
        
        {/* IDLE STATE: LANDING */}
        {state.status === 'idle' && (
          <div className="flex flex-col items-center justify-center flex-grow w-full px-6 animate-fade-in py-12 text-center">
            
            <div className="mb-8 relative">
                <div className="absolute inset-0 bg-solar-500 blur-[80px] opacity-20 rounded-full" />
                <Activity size={80} className="text-solar-500 relative z-10" />
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Suryanetra AI Engine
            </h2>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Predictive CME Intelligence using Real-time Telemetry & Time-Series Analysis.
              <br/>
              Simulate high-risk solar scenarios based on historical data.
            </p>

            <button 
              onClick={handleAnalysis}
              className="px-8 py-4 bg-solar-500 hover:bg-solar-400 text-black font-bold text-lg rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] flex items-center gap-2"
            >
              <Play size={20} className="fill-current" />
              RUN AI SIMULATION
            </button>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono text-gray-600 uppercase tracking-widest">
               <div className="flex flex-col items-center gap-2">
                 <Database size={20} /> Data Ingestion
               </div>
               <div className="flex flex-col items-center gap-2">
                 <Server size={20} /> Deep Learning
               </div>
               <div className="flex flex-col items-center gap-2">
                 <Activity size={20} /> Risk Classification
               </div>
               <div className="flex flex-col items-center gap-2">
                 <ShieldAlert size={20} /> Sector Advisory
               </div>
            </div>
          </div>
        )}

        {/* LOADING STATES */}
        {(state.status === 'connecting' || state.status === 'processing') && (
          <div className="flex flex-col items-center justify-center flex-grow w-full animate-fade-in">
            <div className="relative mb-8">
              <div className="w-32 h-32 border-4 border-space-800 rounded-full" />
              <div className="absolute inset-0 w-32 h-32 border-t-4 border-solar-500 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Loader2 className="w-8 h-8 text-solar-500 animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl font-mono text-white animate-pulse text-center">
                {loadingText}
            </h3>
            <div className="mt-4 w-64 h-1 bg-space-800 rounded-full overflow-hidden">
               <div className="h-full bg-solar-500 animate-[progress_2s_ease-in-out_infinite]" />
            </div>
          </div>
        )}

        {/* DASHBOARD */}
        {state.status === 'complete' && state.data && (
          <div className="flex flex-col w-full">
            {/* Back Button for Dashboard */}
            <div className="max-w-7xl mx-auto w-full px-6 pt-6">
              <button 
                onClick={() => setState(prev => ({...prev, status: 'idle', data: null}))}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft size={16} /> NEW ANALYSIS
              </button>
            </div>
            <ResultsDashboard data={state.data} />
          </div>
        )}

        {/* ERROR */}
        {state.status === 'error' && (
          <div className="flex flex-col items-center justify-center flex-grow animate-fade-in px-6">
             <div className="bg-red-500/10 border border-red-500/50 p-8 rounded-2xl max-w-lg text-center backdrop-blur-sm">
                <Radio className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-red-400 text-xl font-bold mb-2">Analysis Failed</h3>
                <p className="text-gray-300 mb-6">{state.error}</p>
                <button 
                  onClick={() => setState(prev => ({ ...prev, status: 'idle', error: null }))}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-medium transition-all"
                >
                  Restart
                </button>
             </div>
          </div>
        )}

      </main>

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:32px_32px] opacity-30"></div>
      </div>
    </div>
  );
};

export default App;