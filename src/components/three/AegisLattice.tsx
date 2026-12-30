"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AegisLatticeFallback } from "./AegisLatticeFallback";
import { useTheme } from "@/components/providers/ThemeProvider";

export interface AegisLatticeProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const NODE_COUNT = 32;
const NODE_RADIUS = 1.78;
const ACCENT_NODE_INDICES = new Set([2, 11, 19, 28]);

interface LatticeResources {
  coreGeo: THREE.IcosahedronGeometry;
  coreMat: THREE.MeshStandardMaterial;
  coreEdgesGeo: THREE.EdgesGeometry;
  coreEdgesMat: THREE.LineBasicMaterial;
  outerEdgesGeo: THREE.EdgesGeometry;
  outerEdgesMat: THREE.LineBasicMaterial;
  ringPrimaryGeo: THREE.TorusGeometry;
  ringPrimaryMat: THREE.MeshBasicMaterial;
  ringSecondaryGeo: THREE.EdgesGeometry;
  ringSecondaryMat: THREE.LineBasicMaterial;
  nodeSphereGeo: THREE.SphereGeometry;
  nodeMat: THREE.MeshBasicMaterial;
  nodeLinesGeo: THREE.BufferGeometry;
  nodeLinesMat: THREE.LineBasicMaterial;
  nodePositions: THREE.Vector3[];
}

function buildFibonacciSphereNodes(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * rAtY * radius,
        y * radius,
        Math.sin(theta) * rAtY * radius,
      ),
    );
  }
  return points;
}

function buildGraphEdgesGeometry(points: THREE.Vector3[]): THREE.BufferGeometry {
  const edgePositions: number[] = [];
  const seen = new Set<string>();
  const neighborsPerNode = 2;

  for (let i = 0; i < points.length; i++) {
    const distances: { index: number; dist: number }[] = [];
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      distances.push({ index: j, dist: points[i].distanceTo(points[j]) });
    }
    distances.sort((a, b) => a.dist - b.dist);

    for (let k = 0; k < neighborsPerNode; k++) {
      const target = distances[k].index;
      const a = Math.min(i, target);
      const b = Math.max(i, target);
      const key = `${a}-${b}`;
      if (seen.has(key)) continue;
      seen.add(key);

      edgePositions.push(
        points[a].x,
        points[a].y,
        points[a].z,
        points[b].x,
        points[b].y,
        points[b].z,
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(edgePositions, 3));
  return geo;
}

function createLatticeResources(): LatticeResources {
  const coreGeo = new THREE.IcosahedronGeometry(1.22, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: "#dad7e9",
    roughness: 0.5,
    metalness: 0.12,
    flatShading: true,
  });

  const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo, 1);
  const coreEdgesMat = new THREE.LineBasicMaterial({
    color: "#171721",
    transparent: true,
    opacity: 0.09,
  });

  const outerSourceGeo = new THREE.IcosahedronGeometry(1.52, 1);
  const outerEdgesGeo = new THREE.EdgesGeometry(outerSourceGeo);
  outerSourceGeo.dispose();

  const outerEdgesMat = new THREE.LineBasicMaterial({
    color: "#7757e8",
    transparent: true,
    opacity: 0.48,
  });

  const ringPrimaryGeo = new THREE.TorusGeometry(1.98, 0.008, 8, 96);
  const ringPrimaryMat = new THREE.MeshBasicMaterial({
    color: "#7757e8",
    transparent: true,
    opacity: 0.28,
  });

  const octSourceGeo = new THREE.RingGeometry(2.12, 2.135, 8);
  const ringSecondaryGeo = new THREE.EdgesGeometry(octSourceGeo);
  octSourceGeo.dispose();

  const ringSecondaryMat = new THREE.LineBasicMaterial({
    color: "#171721",
    transparent: true,
    opacity: 0.13,
  });

  const nodePositions = buildFibonacciSphereNodes(NODE_COUNT, NODE_RADIUS);
  const nodeSphereGeo = new THREE.SphereGeometry(0.032, 10, 10);
  const nodeMat = new THREE.MeshBasicMaterial({
    color: "#ffffff",
    toneMapped: false,
    transparent: true,
    opacity: 0.88,
  });

  const nodeLinesGeo = buildGraphEdgesGeometry(nodePositions);
  const nodeLinesMat = new THREE.LineBasicMaterial({
    color: "#171721",
    transparent: true,
    opacity: 0.11,
  });

  return {
    coreGeo,
    coreMat,
    coreEdgesGeo,
    coreEdgesMat,
    outerEdgesGeo,
    outerEdgesMat,
    ringPrimaryGeo,
    ringPrimaryMat,
    ringSecondaryGeo,
    ringSecondaryMat,
    nodeSphereGeo,
    nodeMat,
    nodeLinesGeo,
    nodeLinesMat,
    nodePositions,
  };
}

function disposeLatticeResources(res: LatticeResources): void {
  res.coreGeo.dispose();
  res.coreMat.dispose();
  res.coreEdgesGeo.dispose();
  res.coreEdgesMat.dispose();
  res.outerEdgesGeo.dispose();
  res.outerEdgesMat.dispose();
  res.ringPrimaryGeo.dispose();
  res.ringPrimaryMat.dispose();
  res.ringSecondaryGeo.dispose();
  res.ringSecondaryMat.dispose();
  res.nodeSphereGeo.dispose();
  res.nodeMat.dispose();
  res.nodeLinesGeo.dispose();
  res.nodeLinesMat.dispose();
}

interface LatticeSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function LatticeScene({ scrollProgressRef }: LatticeSceneProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const rootGroupRef = useRef<THREE.Group | null>(null);
  const shellGroupRef = useRef<THREE.Group | null>(null);
  const nodeGroupRef = useRef<THREE.Group | null>(null);
  const ringGroupRef = useRef<THREE.Group | null>(null);
  const instancedRef = useRef<THREE.InstancedMesh | null>(null);

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const idleAngleRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  const [resources, setResources] = useState<LatticeResources | null>(null);

  useEffect(() => {
    const created = createLatticeResources();
    setResources(created);

    return () => {
      disposeLatticeResources(created);
    };
  }, []);

  useEffect(() => {
    if (!resources) return;

    resources.coreMat.color.set(isDark ? "#1e1b38" : "#dad7e9");
    resources.coreMat.roughness = isDark ? 0.36 : 0.5;
    resources.coreMat.metalness = isDark ? 0.38 : 0.12;
    resources.coreEdgesMat.color.set(isDark ? "#c4b5fd" : "#171721");
    resources.coreEdgesMat.opacity = isDark ? 0.22 : 0.09;
    resources.outerEdgesMat.color.set(isDark ? "#9c82ff" : "#7757e8");
    resources.outerEdgesMat.opacity = isDark ? 0.72 : 0.48;
    resources.ringPrimaryMat.color.set(isDark ? "#a78bfa" : "#7757e8");
    resources.ringPrimaryMat.opacity = isDark ? 0.45 : 0.28;
    resources.ringSecondaryMat.color.set(isDark ? "#dcd8ff" : "#171721");
    resources.ringSecondaryMat.opacity = isDark ? 0.24 : 0.13;
    resources.nodeLinesMat.color.set(isDark ? "#dcd8ff" : "#171721");
    resources.nodeLinesMat.opacity = isDark ? 0.24 : 0.11;

    if (instancedRef.current) {
      const mesh = instancedRef.current;
      const dummy = new THREE.Object3D();
      const inkColor = new THREE.Color(isDark ? "#e4e0ff" : "#171721");
      const accentColor = new THREE.Color(isDark ? "#a78bfa" : "#7757e8");

      for (let i = 0; i < resources.nodePositions.length; i++) {
        const pos = resources.nodePositions[i];
        const isAccent = ACCENT_NODE_INDICES.has(i);

        dummy.position.copy(pos);
        dummy.scale.setScalar(isAccent ? 1.48 : 0.92);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, isAccent ? accentColor : inkColor);
      }

      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }, [resources, isDark]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    mediaQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  useFrame((_, rawDelta) => {
    const group = rootGroupRef.current;
    if (!group) return;

    const delta = Math.min(rawDelta, 0.05);
    const scrollProgress = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);
    const isReduced = reducedMotionRef.current;

    if (!isReduced) {
      idleAngleRef.current += delta * 0.08;
    }

    const pointerYaw = isReduced ? 0 : pointerRef.current.x * 0.14;
    const pointerPitch = isReduced ? 0 : pointerRef.current.y * 0.14;

    const targetRotY = idleAngleRef.current + pointerYaw;
    const targetRotX = 0.2 + pointerPitch;

    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3.6, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3.6, delta);

    const targetScale = THREE.MathUtils.lerp(1.0, 1.12, scrollProgress);
    const targetPosY = THREE.MathUtils.lerp(0, 0.34, scrollProgress);
    const targetPosZ = THREE.MathUtils.lerp(0, -0.78, scrollProgress);

    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 4.2, delta);
    group.scale.setScalar(nextScale);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetPosY, 4.2, delta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetPosZ, 4.2, delta);

    if (!isReduced) {
      if (shellGroupRef.current) {
        shellGroupRef.current.rotation.y -= delta * 0.035;
        shellGroupRef.current.rotation.z += delta * 0.015;
      }
      if (nodeGroupRef.current) {
        nodeGroupRef.current.rotation.y += delta * 0.025;
        nodeGroupRef.current.rotation.x += delta * 0.012;
      }
      if (ringGroupRef.current) {
        ringGroupRef.current.rotation.z += delta * 0.028;
      }
    }
  });

  if (!resources) return null;

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 0.86} color={isDark ? "#b8b0f0" : "#f5f4fb"} />
      <directionalLight position={[4.5, 5.2, 6]} intensity={isDark ? 1.65 : 1.32} color={isDark ? "#dcd5ff" : "#ffffff"} />
      <directionalLight position={[-4.5, -2.5, -3.5]} intensity={isDark ? 1.35 : 0.9} color={isDark ? "#8c6ff7" : "#c4b5fd"} />
      <directionalLight position={[0, -4, 3]} intensity={isDark ? 0.52 : 0.34} color={isDark ? "#6b55cc" : "#eceaf6"} />

      <group ref={rootGroupRef} rotation={[0.2, 0.35, 0]}>
        {/* Faceted architectural core shield */}
        <mesh geometry={resources.coreGeo} material={resources.coreMat} />
        <lineSegments geometry={resources.coreEdgesGeo} material={resources.coreEdgesMat} />

        {/* Concentric outer defense wireframe shell */}
        <group ref={shellGroupRef}>
          <lineSegments geometry={resources.outerEdgesGeo} material={resources.outerEdgesMat} />
        </group>

        {/* Secondary ultra-thin geometric orbital rings */}
        <group ref={ringGroupRef} rotation={[Math.PI * 0.38, -0.32, 0.25]}>
          <mesh geometry={resources.ringPrimaryGeo} material={resources.ringPrimaryMat} />
          <lineSegments
            geometry={resources.ringSecondaryGeo}
            material={resources.ringSecondaryMat}
            rotation={[0.52, 0.38, 0.4]}
          />
        </group>

        {/* Sparse encrypted node graph */}
        <group ref={nodeGroupRef}>
          <instancedMesh
            ref={instancedRef}
            args={[resources.nodeSphereGeo, resources.nodeMat, NODE_COUNT]}
          />
          <lineSegments geometry={resources.nodeLinesGeo} material={resources.nodeLinesMat} />
        </group>
      </group>
    </>
  );
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

export function AegisLattice({ scrollProgressRef }: AegisLatticeProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setMounted(true);
    setWebglAvailable(detectWebGLSupport());
  }, []);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "120px", threshold: 0.01 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  const showFallback = !mounted || !webglAvailable || contextLost;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center select-none"
    >
      {showFallback ? (
        <AegisLatticeFallback />
      ) : (
        <WebGLErrorBoundary fallback={<AegisLatticeFallback />}>
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.4], fov: 38, near: 0.1, far: 30 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              preserveDrawingBuffer: false,
            }}
            style={{ width: "100%", height: "100%", background: "transparent" }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
              const domElement = gl.domElement;
              const handleContextLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              domElement.addEventListener("webglcontextlost", handleContextLost, false);
            }}
          >
            <LatticeScene scrollProgressRef={scrollProgressRef} />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}

export default AegisLattice;
