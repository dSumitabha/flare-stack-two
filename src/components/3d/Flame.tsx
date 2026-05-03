import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

export const Flame = () => {
  const intensity = useStore((state) => state.flameIntensity);
  const gasMix = useStore((state) => state.gasMix);
  const emergencyMode = useStore((state) => state.emergencyMode);

  // Dynamic color based on gas mix
  // High Natural Gas -> Yellow/Orange
  // High COG -> Blue/Clear
  // High BFG -> Reddish
  const flameColor = useMemo(() => {
    if (emergencyMode) return new THREE.Color('#ff2200');
    
    const r = (gasMix.natural * 1.5 + gasMix.bfg * 0.5) / 100;
    const g = (gasMix.natural * 1.0 + gasMix.cog * 0.2) / 100;
    const b = (gasMix.cog * 1.2) / 100;
    
    return new THREE.Color(r, g, b);
  }, [gasMix, emergencyMode]);

  const flameRef = React.useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!flameRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Animate scale based on intensity + noise
    const scaleY = (1.5 + Math.sin(t * 10) * 0.1) * intensity;
    const scaleXZ = (1.0 + Math.cos(t * 8) * 0.05) * Math.max(0.5, intensity * 0.8);
    
    flameRef.current.scale.set(scaleXZ, scaleY, scaleXZ);
    flameRef.current.position.y = 8 + (scaleY / 2);
  });

  return (
    <group>
      {/* Inner Core Flame */}
      <Float speed={5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={flameRef} position={[0, 8, 0]}>
          <cylinderGeometry args={[0.2, 1, 1, 16]} />
          <MeshDistortMaterial
            color={flameColor}
            emissive={flameColor}
            emissiveIntensity={2 * intensity}
            distort={0.4}
            speed={4}
            transparent
            opacity={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>

      {/* Point Light from Flame */}
      <pointLight
        position={[0, 10, 0]}
        intensity={20 * intensity}
        color={flameColor}
        distance={20}
        decay={2}
      />

      {/* Particles / Heat Distortion Simulation */}
      <Sparkles
        count={50}
        scale={2}
        size={2}
        speed={0.5}
        opacity={intensity}
        color={flameColor}
        position={[0, 11, 0]}
      />
    </group>
  );
};
