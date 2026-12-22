import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function ThreeCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1, // Behind all other content
      }}
      orbitControls={false} // Disable orbit controls to avoid interference
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      {/* Subtle background cube - very faint */}
      <mesh>
        <boxGeometry args={[100, 100, 100]} />
        <meshStandardMaterial
          color="#00d4aa"
          opacity={0.03}
          transparent
          wireframe={false}
        />
      </mesh>
    </Canvas>
  );
}