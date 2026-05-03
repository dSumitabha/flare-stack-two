import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { FlareStack, Pipes } from './FlareStack';
import { Flame } from './Flame';
import { useStore } from '../../store/useStore';

const SimulationController = () => {
  const updateSimulation = useStore((state) => state.updateSimulation);
  useFrame((_, delta) => {
    updateSimulation(delta);
  });
  return null;
};

export const Scene = () => {
  return (
    <div className="w-full h-full bg-[#050505]">
      <Canvas shadows>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[12, 10, 12]} fov={45} />
          <OrbitControls 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2.1} 
            minDistance={8} 
            maxDistance={25} 
          />

          <SimulationController />

          {/* Environment & Lighting */}
          <ambientLight intensity={0.2} />
          <spotLight 
            position={[10, 15, 10]} 
            angle={0.15} 
            penumbra={1} 
            intensity={2} 
            castShadow 
          />
          <Environment preset="night" />

          {/* Scene Objects */}
          <group position={[0, -2, 0]}>
            <FlareStack />
            <Flame />
            <Pipes />
            
            {/* Ground */}
            <Grid 
              infiniteGrid 
              fadeDistance={50} 
              fadeStrength={5} 
              cellSize={1} 
              sectionSize={5} 
              sectionColor="#222" 
              cellColor="#111" 
            />
            <ContactShadows 
              position={[0, 0, 0]} 
              opacity={0.4} 
              scale={20} 
              blur={2} 
              far={4.5} 
            />
          </group>
        </Suspense>
      </Canvas>
    </div>
  );
};
