import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../../store/useStore';

interface GaugeProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  color: string;
}

export const Gauge = ({ label, value, min, max, unit, color }: GaugeProps) => {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  
  return (
    <div className="flex flex-col items-center justify-center p-3 space-y-1 relative group">
      {/* Background Ring */}
      <svg className="w-24 h-24 transform -rotate-90">
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          className="text-white/5"
        />
        <motion.circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={251.2}
          initial={{ strokeDashoffset: 251.2 }}
          animate={{ strokeDashoffset: 251.2 - (251.2 * percentage) / 100 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={color}
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center transform translate-y-2">
        <span className="text-lg font-mono font-bold leading-none">{Math.round(value)}</span>
        <span className="text-[9px] text-white/40 uppercase font-mono">{unit}</span>
      </div>
      
      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 pt-2">{label}</span>
    </div>
  );
};

export const GaugeGrid = () => {
  const pressure = useStore((state) => state.pressure);
  const flowRate = useStore((state) => state.flowRate);
  const temp = useStore((state) => state.temperature);

  return (
    <div className="flex space-x-8 px-8 py-4 bg-black/60 backdrop-blur-lg border-t border-white/5 items-center justify-center">
      <Gauge 
        label="Pressure" 
        value={pressure} 
        min={0} 
        max={1000} 
        unit="PSI" 
        color="text-blue-500" 
      />
      <Gauge 
        label="Flow Rate" 
        value={flowRate} 
        min={0} 
        max={300} 
        unit="M3/H" 
        color="text-emerald-500" 
      />
      <Gauge 
        label="Flame Temp" 
        value={temp} 
        min={0} 
        max={2000} 
        unit="°C" 
        color="text-orange-500" 
      />
    </div>
  );
};
