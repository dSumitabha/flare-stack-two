import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Zap, AlertTriangle, ThermometerSun, Activity } from 'lucide-react';

export const ControlPanel = () => {
  const gasMix = useStore((state) => state.gasMix);
  const setGasMix = useStore((state) => state.setGasMix);
  const emergencyMode = useStore((state) => state.emergencyMode);
  const setEmergencyMode = useStore((state) => state.setEmergencyMode);
  
  const intensity = useStore((state) => state.flameIntensity);
  const temp = useStore((state) => state.temperature);
  const pressure = useStore((state) => state.pressure);

  const handleSliderChange = (key: keyof typeof gasMix, value: number) => {
    const otherKeys = (Object.keys(gasMix) as Array<keyof typeof gasMix>).filter(k => k !== key);
    const currentValue = gasMix[key];
    const diff = value - currentValue;
    
    // Normalize logic: when one increases, others decrease proportionally
    const updatedMix = { ...gasMix };
    updatedMix[key] = value;
    
    const totalOthers = otherKeys.reduce((acc, k) => acc + gasMix[k], 0);
    
    if (totalOthers > 0) {
      otherKeys.forEach(k => {
        const share = gasMix[k] / totalOthers;
        updatedMix[k] = Math.max(0, updatedMix[k] - (diff * share));
      });
    } else {
      // If others are zero, just split the diff
      otherKeys.forEach(k => {
        updatedMix[k] = Math.max(0, updatedMix[k] - (diff / 2));
      });
    }

    setGasMix(updatedMix);
  };

  return (
    <div className="p-6 h-full flex flex-col space-y-6 overflow-y-auto bg-black/40 backdrop-blur-md border-l border-white/5 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/50">System Console</h2>
          <h1 className="text-xl font-bold tracking-tight">GAS MIXING STATION</h1>
        </div>
        <div className="flex space-x-2">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-emerald-400 uppercase">System Ready</span>
            <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">v4.2.0-STABLE</span>
          </div>
        </div>
      </div>

      {/* Sliders Area */}
      <div className="space-y-8 py-4">
        <MixSlider 
          label="COG (Coke Oven Gas)" 
          value={gasMix.cog} 
          onChange={(v) => handleSliderChange('cog', v)}
          color="bg-blue-500"
          desc="High calorific value, byproduct of coal carbonization."
        />
        <MixSlider 
          label="BFG (Blast Furnace Gas)" 
          value={gasMix.bfg} 
          onChange={(v) => handleSliderChange('bfg', v)}
          color="bg-orange-600"
          desc="Low heating value, lean gas from smelting process."
        />
        <MixSlider 
          label="Natural Gas" 
          value={gasMix.natural} 
          onChange={(v) => handleSliderChange('natural', v)}
          color="bg-yellow-500"
          desc="Primary methane supplement for combustion stability."
        />
      </div>

      {/* Derived Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mt-auto">
        <MetricCard 
          icon={<Activity size={14} />} 
          label="Flow Efficiency" 
          value={`${Math.round((intensity / 1.5) * 100)}%`} 
          color="text-emerald-400"
        />
        <MetricCard 
          icon={<ThermometerSun size={14} />} 
          label="Exhaust Temp" 
          value={`${Math.round(temp)}°C`} 
          color="text-orange-400"
        />
      </div>

      {/* Emergency Control */}
      <button 
        onClick={() => setEmergencyMode(!emergencyMode)}
        className={`w-full py-4 mt-6 border-2 flex items-center justify-center space-x-3 transition-all duration-300 rounded-lg group ${
          emergencyMode 
          ? 'bg-red-600 border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]' 
          : 'bg-transparent border-red-900/50 hover:bg-red-900/20 active:scale-95'
        }`}
      >
        <AlertTriangle className={emergencyMode ? 'animate-pulse' : 'text-red-600'} size={20} />
        <span className={`font-bold tracking-widest uppercase ${emergencyMode ? 'text-white' : 'text-red-600'}`}>
          {emergencyMode ? 'ABORT EMERGENCY' : 'EMERGENCY PURGE'}
        </span>
      </button>

      {/* Footer System Info */}
      <div className="pt-6 border-t border-white/5 flex flex-col space-y-1">
        <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-tighter">
          <span>Main Pressure Line</span>
          <span>{Math.round(pressure)} PSI</span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, pressure / 10)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

interface MixSliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  color: string;
  desc: string;
}

const MixSlider = ({ label, value, onChange, color, desc }: MixSliderProps) => {
  return (
    <div className="space-y-2 group">
      <div className="flex justify-between items-end">
        <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">{label}</label>
        <span className="text-xl font-mono font-bold">{Math.round(value)}%</span>
      </div>
      <input 
        type="range" 
        min="0" 
        max="100" 
        step="1"
        value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className={`w-full h-1.5 appearance-none rounded-full bg-white/10 accent-white cursor-pointer transition-all hover:bg-white/20`}
      />
      <p className="text-[10px] leading-relaxed text-white/30 font-light opacity-0 group-hover:opacity-100 transition-opacity">
        {desc}
      </p>
    </div>
  );
};

const MetricCard = ({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) => (
  <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex flex-col space-y-2">
    <div className="flex items-center space-x-2 text-white/40">
      {icon}
      <span className="text-[9px] uppercase tracking-wider font-mono">{label}</span>
    </div>
    <span className={`text-lg font-bold font-mono tracking-tight ${color}`}>{value}</span>
  </div>
);
