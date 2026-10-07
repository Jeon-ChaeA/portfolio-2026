"use client";

import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  PresentationControls,
  Environment,
  Bounds,
  Center,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useReducedMotion } from "motion/react";
import { Suspense, useEffect, useRef } from "react";

function Lamp() {
  const { scene } = useGLTF("/lamp.glb", true);
  const reduce = useReducedMotion();
  // 로드 시 "켜지는" 애니메이션용
  const litMats = useRef<{ mat: THREE.MeshStandardMaterial; target: number }[]>(
    [],
  );
  const bulbLight = useRef<THREE.PointLight | null>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    let k: number;
    if (reduce) {
      k = 1;
    } else {
      const tt = t.current;
      if (tt < 0.6) {
        k = 0; // 로드 직후 잠깐 꺼짐
      } else {
        const u = Math.min(1, (tt - 0.6) / 1.5); // 1.5s 동안 점등
        const ease = u * u * (3 - 2 * u);
        // 켜질 때 자연스러운 미세 깜빡임 (초반에만, 점점 사라짐)
        const flick = 1 + 0.22 * Math.sin(tt * 34) * Math.max(0, 1 - u * 1.4);
        k = Math.max(0, Math.min(1, ease * flick));
      }
    }
    for (const { mat, target } of litMats.current)
      mat.emissiveIntensity = target * k;
    if (bulbLight.current) bulbLight.current.intensity = 0.9 * k;
  });

  useEffect(() => {
    litMats.current = [];
    // 이전 시도의 필라멘트 제거(캐시 대비)
    const oldFil = scene.getObjectByName("procedural-filament");
    oldFil?.parent?.remove(oldFil);

    scene.updateMatrixWorld(true);
    const bulbs: { mesh: THREE.Mesh; y: number }[] = [];

    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      // 유리는 불투명 유지(박스 방지)
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      mats.forEach((m) => {
        const mat = m as THREE.MeshPhysicalMaterial;
        if (/glass/i.test(mat.name || "")) {
          mat.transparent = false;
          mat.opacity = 1;
          mat.depthWrite = true;
          if ("transmission" in mat) mat.transmission = 0;
          mat.needsUpdate = true;
        }
        // 금속(스프링 등) 거칠게 — 전구 반사 번쩍임 방지
        if (/metal/i.test(mat.name || "")) {
          (mat as THREE.MeshStandardMaterial).roughness = 0.6;
          mat.needsUpdate = true;
        }
      });

      if (/bulb/i.test(mesh.name)) {
        // 재질 복제(공유 재질 발광 번짐 방지) + 발광 초기화
        mesh.material = (mesh.material as THREE.Material).clone();
        (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0;
        const box = new THREE.Box3().setFromObject(mesh);
        bulbs.push({ mesh, y: (box.min.y + box.max.y) / 2 });
      } else if (/inner_glass/i.test(mesh.name)) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color("#ffcf8a");
        mat.emissiveIntensity = 0;
        mat.toneMapped = false;
        mat.needsUpdate = true;
        litMats.current.push({ mat, target: 3.5 });
      }
    });

    // 갓(상단)에 있는 전구만 발광 (처음엔 꺼둠 → useFrame에서 서서히 켜짐)
    const maxY = Math.max(...bulbs.map((b) => b.y));
    bulbs.forEach(({ mesh, y }) => {
      if (maxY - y < 0.1) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color("#ffb84a");
        mat.emissiveIntensity = 0;
        mat.toneMapped = false;
        mat.needsUpdate = true;
        litMats.current.push({ mat, target: 6.5 });
      }
    });
    // 포인트 라이트는 쓰지 않음(접힌 팔/스프링까지 비춰서) — 발광만으로 표현
    const existing = bulbs
      .map((b) => b.mesh.children.find((c) => (c as THREE.Light).isLight))
      .find(Boolean) as THREE.PointLight | undefined;
    if (existing) existing.intensity = 0;
    bulbLight.current = null;
    t.current = 0; // 리로드 시 애니메이션 재시작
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
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} />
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
        <Environment preset="city" environmentIntensity={0.5} />
      </Suspense>
      <EffectComposer>
        <Bloom
          luminanceThreshold={1.5}
          luminanceSmoothing={0.25}
          intensity={0.55}
          mipmapBlur
          radius={0.5}
        />
      </EffectComposer>
    </Canvas>
  );
}
