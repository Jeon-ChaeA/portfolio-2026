"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  PresentationControls,
  Environment,
  Bounds,
  Center,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";

function Lamp({ isOn, durationMs, onReady }: { isOn: boolean; durationMs: number; onReady: () => void }) {
  const litMaterials = useRef<{ material: THREE.MeshStandardMaterial; intensity: number }[]>([]);
  const brightness = useRef(0);
  const transition = useRef({ from: 0, to: 0, start: 0, duration: 0 });
  const { scene: source } = useGLTF("/lamp.glb", true);
  // Keep cached GLTF materials untouched across remounts and other views.
  const scene = useMemo(() => {
    const copy = source.clone(true);
    copy.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map((material) => material.clone())
        : mesh.material.clone();
    });
    return copy;
  }, [source]);
  useLayoutEffect(() => {
    litMaterials.current = [];
    brightness.current = 0;
    // 이전 시도의 필라멘트 제거(캐시 대비)
    const oldFil = scene.getObjectByName("procedural-filament");
    oldFil?.parent?.remove(oldFil);

    scene.updateMatrixWorld(true);
    const bulbs: { mesh: THREE.Mesh; y: number }[] = [];
    let lightMesh: THREE.Mesh | null = null;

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
          // 반투명 유리 — 연한 노란색으로 은은하게 빛나는 전구 유리
          const gm = mat as THREE.MeshStandardMaterial;
          gm.color = new THREE.Color("#ffeec2");
          gm.emissive = new THREE.Color("#ffe3a0");
          gm.emissiveIntensity = 1.3;
          gm.toneMapped = false;
          gm.transparent = true;
          gm.opacity = 0.5;
          gm.depthWrite = false;
          if ("transmission" in gm) gm.transmission = 0.48;
          gm.roughness = 0.16;
          gm.needsUpdate = true;
        }
        // 금속(스프링 등) 거칠게 — 전구 반사 번쩍임 방지
        if (/metal/i.test(mat.name || "")) {
          (mat as THREE.MeshStandardMaterial).roughness = 0.6;
          mat.needsUpdate = true;
        }
        // 실제 빛나는 전구 발광부(Bulb_Light_Mat)
        if (/light/i.test(mat.name || "")) {
          const lm = mat as THREE.MeshStandardMaterial;
          lm.emissive = new THREE.Color("#ffba4e");
          lm.emissiveIntensity = 1.5;
          lm.toneMapped = false;
          lm.needsUpdate = true;
          lightMesh = mesh;
        }
      });

      if (/bulb/i.test(mesh.name)) {
        // 재질 복제(공유 재질 발광 번짐 방지) + 발광 초기화
        mats.forEach((material) => {
          (material as THREE.MeshStandardMaterial).emissiveIntensity = 0;
        });
        const box = new THREE.Box3().setFromObject(mesh);
        bulbs.push({ mesh, y: (box.min.y + box.max.y) / 2 });
      } else if (/inner_glass/i.test(mesh.name)) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color("#ffcf8a");
        mat.emissiveIntensity = 2; // 갓 안쪽 은은하게
        mat.toneMapped = false;
        mat.needsUpdate = true;
      }
    });

    // 갓(상단)에 있는 전구만 즉시 발광
    const maxY = Math.max(...bulbs.map((b) => b.y));
    bulbs.forEach(({ mesh, y }) => {
      if (maxY - y < 0.1) {
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => {
          const mat = material as THREE.MeshStandardMaterial;
          mat.emissive = new THREE.Color("#ffb84a");
          mat.emissiveIntensity = 2;
          mat.toneMapped = false;
          mat.needsUpdate = true;
        });
      }
    });
    // 포인트 라이트는 쓰지 않음(접힌 팔/스프링까지 비춰서) — 발광만으로 표현
    const existing = bulbs
      .map((b) => b.mesh.children.find((c) => (c as THREE.Light).isLight))
      .find(Boolean) as THREE.PointLight | undefined;
    if (existing) existing.intensity = 0;

    // 유리 안에 비치는 가는 나선 필라멘트
    const lm = lightMesh as THREE.Mesh | null;
    if (lm && !lm.getObjectByName("procedural-filament")) {
      lm.geometry.computeBoundingBox();
      const bb = lm.geometry.boundingBox!;
      const c = new THREE.Vector3();
      bb.getCenter(c);
      const s = new THREE.Vector3();
      bb.getSize(s);
      const rad = Math.min(s.x, s.z) * 0.22;
      const hgt = s.y * 0.6;
      const seg = 140;
      const turns = 5;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= seg; i++) {
        const u = i / seg;
        const a = u * Math.PI * 2 * turns;
        pts.push(
          new THREE.Vector3(Math.cos(a) * rad, (u - 0.5) * hgt, Math.sin(a) * rad),
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeR = Math.max(Math.min(s.x, s.z) * 0.05, 0.0006);
      const geo = new THREE.TubeGeometry(curve, 180, tubeR, 6, false);
      const fmat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#5a2a00"),
        emissive: new THREE.Color("#ff9a2e"),
        emissiveIntensity: 6,
        toneMapped: false,
      });
      const filament = new THREE.Mesh(geo, fmat);
      filament.name = "procedural-filament";
      filament.position.copy(c);
      lm.add(filament);
    }
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        const mat = material as THREE.MeshStandardMaterial;
        if (mat.emissive) {
          litMaterials.current.push({ material: mat, intensity: mat.emissiveIntensity });
          // The first rendered frame must be unlit, including cached models.
          mat.emissiveIntensity = 0;
        }
      });
    });
    onReady();
    return () => {
      const filament = scene.getObjectByName("procedural-filament") as THREE.Mesh | undefined;
      if (filament) {
        filament.parent?.remove(filament);
        filament.geometry.dispose();
        (filament.material as THREE.Material).dispose();
      }
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (!mesh.isMesh) return;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => material.dispose());
      });
    };
  }, [scene, onReady]);

  useLayoutEffect(() => {
    transition.current = { from: brightness.current, to: isOn ? 1 : 0, start: performance.now(), duration: durationMs };
  }, [scene, isOn, durationMs]);

  useFrame(() => {
    const { from, to, start, duration } = transition.current;
    const progress = duration === 0 ? 1 : Math.min(1, (performance.now() - start) / duration);
    brightness.current = THREE.MathUtils.lerp(from, to, progress);
    for (const { material, intensity } of litMaterials.current) {
      // Three.js materials are imperative GPU resources owned by this component.
      // eslint-disable-next-line react-hooks/immutability
      material.emissiveIntensity = intensity * brightness.current;
    }
  });

  // 갓이 왼쪽 + opening(켜진 전구)이 보이는 3/4 (이미지 #12). 부모 그룹에서 좌우 미러.
  return (
    <group scale={[-1, 1, 1]}>
      <primitive object={scene} rotation={[0, -0.8, 0]} />
    </group>
  );
}
function ContextGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => { event.preventDefault(); onLost(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, onLost]);
  return null;
}

export default function LampCanvas({ isOn, durationMs, onReady, onLost }: { isOn: boolean; durationMs: number; onReady: () => void; onLost: () => void }) {
  return (
    <Canvas
      className="cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onCreated={({ gl }) => { gl.domElement.style.touchAction = "pan-y"; }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ContextGuard onLost={onLost} />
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
              <Lamp isOn={isOn} durationMs={durationMs} onReady={onReady} />
            </Center>
          </Bounds>
        </PresentationControls>
        <Environment preset="city" environmentIntensity={0.5} />
      </Suspense>
      <EffectComposer>
        <Bloom
          luminanceThreshold={1.7}
          luminanceSmoothing={0.25}
          intensity={0.5}
          mipmapBlur
          radius={0.45}
        />
      </EffectComposer>
    </Canvas>
  );
}
