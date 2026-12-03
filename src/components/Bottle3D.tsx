import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox, Text } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Bottle() {
  const bottle = useRef<Group>(null);
  useFrame((state, delta) => {
    if (bottle.current) {
      bottle.current.rotation.y += delta * 0.13;
      bottle.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.045;
    }
  });

  return (
    <group ref={bottle} position={[0, -0.15, 0]}>
      <RoundedBox args={[1.45, 2.45, 0.66]} radius={0.16} smoothness={5} position={[0, 0, 0]}>
        <meshPhysicalMaterial color="#b18c52" metalness={0.22} roughness={0.16} transmission={0.42} thickness={0.8} clearcoat={1} clearcoatRoughness={0.08} />
      </RoundedBox>
      <RoundedBox args={[1.27, 1.05, 0.08]} radius={0.08} smoothness={4} position={[0, -0.2, 0.36]}>
        <meshStandardMaterial color="#17140f" metalness={0.3} roughness={0.36} />
      </RoundedBox>
      <Text position={[0, -0.03, 0.415]} fontSize={0.14} letterSpacing={0.15} color="#c8a667" anchorX="center" anchorY="middle">
        LUXE PARFUM
      </Text>
      <Text position={[0, -0.3, 0.415]} fontSize={0.075} letterSpacing={0.1} color="#d9c9aa" anchorX="center" anchorY="middle">
        OUD ROYALE
      </Text>
      <mesh position={[0, 1.32, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.35, 48]} />
        <meshStandardMaterial color="#b08a3c" metalness={0.82} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.13, 48]} />
        <meshStandardMaterial color="#d8bd83" metalness={0.78} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.27, 0]}>
        <cylinderGeometry args={[0.31, 0.31, 0.07, 48]} />
        <meshStandardMaterial color="#c49d58" metalness={0.75} roughness={0.25} />
      </mesh>
    </group>
  );
}

export default function Bottle3D() {
  return (
    <Canvas camera={{ position: [3.3, 2.2, 5.2], fov: 36 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 5, 4]} intensity={3.2} color="#fff1d2" />
      <pointLight position={[-3, 1, -2]} intensity={2.2} color="#b08a3c" />
      <pointLight position={[0, -2, 3]} intensity={1.2} color="#e8d8ae" />
      <Bottle />
      <ContactShadows position={[0, -1.72, 0]} opacity={0.42} scale={5} blur={2.5} far={3} />
      <OrbitControls enablePan={false} minDistance={4} maxDistance={8} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
