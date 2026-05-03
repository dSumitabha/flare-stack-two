import { Cylinder, MeshWobbleMaterial } from '@react-three/drei';

export const FlareStack = () => {
  return (
    <group>
      {/* Main Column */}
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 1.2, 8, 16]} />
        <meshStandardMaterial 
          color="#333333" 
          metalness={0.9} 
          roughness={0.2} 
        />
      </mesh>

      {/* Ring top cap */}
      <mesh position={[0, 8, 0]} castShadow>
        <torusGeometry args={[0.9, 0.1, 16, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#222" metalness={1} roughness={0.1} />
      </mesh>

      {/* Access platform */}
      <mesh position={[0, 6, 0]} castShadow>
        <cylinderGeometry args={[2, 2, 0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* Support structure ribs */}
      {[0, 90, 180, 270].map((angle, i) => (
        <mesh key={i} position={[Math.sin(angle * Math.PI / 180) * 1, 4, Math.cos(angle * Math.PI / 180) * 1]}>
          <boxGeometry args={[0.1, 8.1, 0.4]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      ))}

      {/* Concrete Base */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3, 3.5, 0.2, 8]} />
        <meshStandardMaterial color="#666" />
      </mesh>
    </group>
  );
};

export const Pipes = () => {
  return (
    <group position={[0, 0.5, 0]}>
      {/* Input Pipe 1 (COG) */}
      <mesh position={[-2, 0, 1.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 4, 16]} />
        <meshStandardMaterial color="#555" metalness={0.8} />
      </mesh>
      
      {/* Input Pipe 2 (BFG) */}
      <mesh position={[2, 0, 1.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 4, 16]} />
        <meshStandardMaterial color="#444" metalness={0.8} />
      </mesh>

      {/* Valves */}
      <mesh position={[-1, 0.3, 1.5]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#ff4400" emissive="#ff4400" emissiveIntensity={0.2} />
      </mesh>
      
      <mesh position={[1, 0.3, 1.5]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
};
