import { Canvas, useFrame } from '@react-three/fiber/native';
import React, { useRef } from 'react';
import { View } from 'react-native';

function RotatingBox() {
  const mesh = useRef<any>(null);
  
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta;
      mesh.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={mesh}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#8b5cf6" />
    </mesh>
  );
}

export const Pet3D = () => {
  return (
    <View style={{ width: '100%', height: 200 }}>
      <Canvas>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />
        <RotatingBox />
      </Canvas>
    </View>
  );
};
