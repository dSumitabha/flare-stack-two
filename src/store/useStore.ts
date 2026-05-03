import { create } from 'zustand';

interface GasMix {
  cog: number;
  bfg: number;
  natural: number;
}

interface SimulatorState {
  gasMix: GasMix;
  pressure: number;
  flowRate: number;
  flameIntensity: number;
  temperature: number;
  emergencyMode: boolean;
  
  // Actions
  setGasMix: (mix: Partial<GasMix>) => void;
  setEmergencyMode: (enabled: boolean) => void;
  updateSimulation: (delta: number) => void;
}

export const useStore = create<SimulatorState>((set, get) => ({
  gasMix: { cog: 30, bfg: 50, natural: 20 },
  pressure: 450,
  flowRate: 120,
  flameIntensity: 0.5,
  temperature: 850,
  emergencyMode: false,

  setGasMix: (newMix) => {
    set((state) => {
      const updatedMix = { ...state.gasMix, ...newMix };
      // Normalize to 100% logic can be handled here or in the component.
      // For now, we'll just update and the UI will handle proportional adjustments if needed.
      return { gasMix: updatedMix };
    });
  },

  setEmergencyMode: (enabled) => set({ emergencyMode: enabled }),

  updateSimulation: (delta) => {
    const { gasMix, emergencyMode } = get();
    
    // Derived values logic
    // Total gas flow is roughly the sum of inputs
    const totalFlow = (gasMix.cog + gasMix.bfg + gasMix.natural) * (emergencyMode ? 2.5 : 1.2);
    
    // Intensity depends on total flow and natural gas ratio (high natural gas = high intensity)
    const intensity = (totalFlow / 120) * (0.8 + (gasMix.natural / 100) * 0.4);
    
    // Temperature depends on COG and Natural gas
    const targetTemp = (gasMix.cog * 10) + (gasMix.natural * 15) + (bfgFuelValue(gasMix.bfg)) + (emergencyMode ? 800 : 0);
    
    // Pressure based on flow
    const targetPressure = totalFlow * 3.5 + (emergencyMode ? 300 : 0);

    set((state) => ({
      flowRate: lerp(state.flowRate, totalFlow, delta * 2),
      flameIntensity: lerp(state.flameIntensity, intensity, delta * 5),
      temperature: lerp(state.temperature, targetTemp, delta),
      pressure: lerp(state.pressure, targetPressure, delta * 1.5),
    }));
  },
}));

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.min(1, t);
}

function bfgFuelValue(bfg: number) {
  // BFG is low calorific, so it doesn't add as much temp
  return bfg * 5;
}
