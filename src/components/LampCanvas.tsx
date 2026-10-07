"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  useGLTF,
  PresentationControls,
  Environment,
  Bounds,
  Center,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useEffect } from "react";

function Lamp() {
  const { scene } = useGLTF("/lamp.glb", true);

  useEffect(() => {
    // 이전 시도의 필라멘트 제거(캐시 대비)
    const oldFil = scene.getObjectByName("procedural-filament");
    oldFil?.parent?.remove(oldFil);

    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      mats.forEach((m) => {
        const mat = m as THREE.MeshPhysicalMaterial;
        // 유리는 불투명 유지(박스 방지)
        if (/glass/i.test(mat.name || "")) {
          mat.transparent = false;
          mat.opacity = 1;
          mat.depthWrite = true;
          if ("transmission" in mat) mat.transmission = 0;
          mat.needsUpdate = true;
        }
      });

      // 전구 발광 — 따뜻한 빛
      if (/bulb/i.test(mesh.name)) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color("#ffb84a");
        mat.emissiveIntensity = 4;
        mat.toneMapped = false;
        mat.needsUpdate = true;
        if (!mesh.children.some((c) => (c as THREE.Light).isLight)) {
          mesh.add(new THREE.PointLight("#ffbf70", 0.6, 0.5, 2));
        }
      } else if (/inner_glass|inner/i.test(mesh.name)) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color("#ffd9a0");
        mat.emissiveIntensity = 0.8;
        mat.toneMapped = false;
        mat.needsUpdate = true;
      }
    });
  }, [scene]);

  // 갓이 왼쪽 + opening(켜진 전구)이 보이는 3/4 (이미지 #12). 부모 그룹에서 좌우 미러.
  return (
    <group scale={[-1, 1, 1]}>
      <primitive object={scene} rotation={[0, -0.8, 0]} />
    </group>
  );
}
useGLTF.preload("/lamp.glb", true);

export default function LampCanvas() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <pointLight
        position={[-1.5, 1, 2]}
        intensity={6}
        distance={10}
        color="#ffd27a"
      />
      <Suspense fallback={null}>
        <PresentationControls
          snap={true}
          polar={[-0.3, 0.3]}
          azimuth={[-0.6, 0.6]}
        >
          <Bounds fit clip margin={1.05}>
            <Center>
              <Lamp />
            </Center>
          </Bounds>
        </PresentationControls>
        <Environment preset="city" />
      </Suspense>
      <EffectComposer>
        <Bloom
          luminanceThreshold={1.45}
          luminanceSmoothing={0.25}
          intensity={0.5}
          mipmapBlur
          radius={0.5}
        />
      </EffectComposer>
    </Canvas>
  );
}
