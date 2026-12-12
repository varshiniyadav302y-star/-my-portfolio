
import { Canvas } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";

function FloatingShape({ position, color, size }) {
  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={2}
    >
      <mesh position={position}>
        <icosahedronGeometry args={[size, 1]} />
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function AnimatedBackground() {
  return (
    <div className="animated-background">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2} />

        <Stars
          radius={100}
          depth={50}
          count={1500}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <FloatingShape
          position={[-3, 1.5, -2]}
          color="#ec4899"
          size={0.7}
        />

        <FloatingShape
          position={[3, -1, -3]}
          color="#a855f7"
          size={1}
        />

        <FloatingShape
          position={[0, 2.5, -4]}
          color="#22d3ee"
          size={0.5}
        />

        <FloatingShape
          position={[-2, -2, -3]}
          color="#f472b6"
          size={0.6}
        />
      </Canvas>
    </div>
  );
}
