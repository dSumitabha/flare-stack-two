/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Scene } from './components/3d/Scene';
import { ControlPanel } from './components/ui/ControlPanel';
import { GaugeGrid } from './components/ui/Gauge';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Power, Info, Settings, HelpCircle } from 'lucide-react';

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen bg-[#050505] text-slate-200 font-sans flex overflow-hidden select-none">
      <AnimatePresence>
        {booting && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center space-y-4"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="w-12 h-12 border-2 border-orange-500 border-t-transparent rounded-full"
            />
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-[10px] font-mono tracking-[0.4em] text-slate-500 uppercase"
            >
              Initializing Systems
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex overflow-hidden">
        {/* Visual Viewport Section */}
        <section className="relative flex-1 bg-gradient-to-b from-[#0a0a0c] to-[#121214] border-r border-slate-800/50 flex flex-col">
          {/* HUD Overlay Top */}
          <div className="absolute top-8 left-8 z-20 space-y-1 pointer-events-none">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Simulation Active</span>
            </div>
            <h1 className="text-2xl font-light tracking-tight text-white uppercase">
              FLARE_STACK_<span className="font-bold">ALPHA-01</span>
            </h1>
          </div>

          {/* Viewport Control Info HUD */}
          <div className="absolute top-8 right-8 z-20 flex gap-4 text-[10px] font-mono text-slate-500 tracking-widest pointer-events-none">
            <div className="px-3 py-1 border border-slate-800 bg-slate-900/50">CAM: ORBIT_FREE</div>
            <div className="px-3 py-1 border border-slate-800 bg-slate-900/50">FPS: 60.0</div>
          </div>

          <div className="flex-1">
            <Scene />
          </div>
          
          {/* Legend / Lower HUD */}
          <div className="absolute bottom-32 left-8 p-4 bg-slate-900/40 backdrop-blur-md rounded border border-slate-800/50 pointer-events-none">
            <h3 className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Telemetry Data</h3>
            <div className="space-y-1.5">
              <StatusLine label="Structure Stability" status="Operational" />
              <StatusLine label="Flame Detection" status="Stable" />
              <StatusLine label="Fuel Efficiency" status="94.2%" />
            </div>
          </div>

          {/* Gauges Footer Area Integration */}
          <div className="absolute bottom-8 left-0 right-0 pointer-events-none px-8">
            <div className="flex justify-center pointer-events-auto">
              <GaugeGrid />
            </div>
          </div>
        </section>

        {/* Technical Sidebar: Control Panel */}
        <aside className="w-[380px] bg-[#0a0a0c] flex-shrink-0 z-10">
          <ControlPanel />
        </aside>
      </main>
    </div>
  );
}

const StatusLine = ({ label, status }: { label: string, status: string }) => (
  <div className="flex items-center justify-between space-x-12">
    <span className="text-[9px] font-medium text-slate-600 uppercase tracking-wider">{label}</span>
    <span className="text-[9px] font-mono text-orange-500 uppercase font-bold">{status}</span>
  </div>
);
