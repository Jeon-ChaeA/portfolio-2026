"use client";

import { Canvas } from "@react-three/fiber";
import {
  useGLTF,
  PresentationControls,
  Environment,
  Bounds,
  Center,
} from "@react-three/drei";
import { Suspense } from "react";

function Lamp() {
  const { scene } = useGLTF("/lamp.glb", true);
  return <primitive object={scene} />;
}
useGLTF.preload("/lamp.glb", true);

/** 드래그로 회전하는 램프 3D. 전구 쪽 따뜻한 포인트 라이트 + 환경맵(글로시). */
export default function LampCanvas() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} />
      <pointLight
        position={[-2, 1.2, 2]}
        intensity={10}
        distance={9}
        color="#fdd04f"
      />
      <Suspense fallback={null}>
        <PresentationControls
          global
          snap={true}
          polar={[-0.4, 0.4]}
          azimuth={[-0.9, 0.9]}
        >
          <Bounds fit clip margin={1.2}>
            <Center>
              <Lamp />
            </Center>
          </Bounds>
        </PresentationControls>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
