"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile, usePrefersReducedMotion } from "@/components/core/useClientMedia";

function seededFloat(seed: number): number {
  const x = Math.sin(seed * 91.3458 + 47.123) * 43758.5453;
  return x - Math.floor(x);
}

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  float harmonicField(vec3 p, float t) {
    float n1 = sin(p.x * 2.6 + t * 1.1) * cos(p.y * 2.4 - t * 0.9) * sin(p.z * 2.8 + t * 0.7);
    float n2 = sin(p.y * 4.5 - t * 1.4) * cos(p.z * 4.2 + t * 1.2) * 0.35;
    return n1 + n2;
  }

  void main() {
    float disp = harmonicField(position, uTime) * (0.14 + uScroll * 0.08);
    vDisplacement = disp;

    vec3 transformed = position + normal * disp;
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorPurple;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);
    float pulse = 0.5 + 0.5 * sin(uTime * 1.2 + vDisplacement * 10.0);

    vec3 baseColor = mix(uColorPurple * 0.25, uColorBlue * 0.65, pulse);
    vec3 rimColor = mix(uColorBlue, uColorCyan, fresnel);
    vec3 finalColor = mix(baseColor, rimColor, clamp(fresnel * 1.15, 0.0, 1.0));

    float scan = 0.92 + 0.08 * sin(vViewPosition.y * 28.0 - uTime * 3.0);
    finalColor *= scan;

    float alpha = clamp(0.28 + fresnel * 0.72, 0.28, 0.95);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.55 + aPhase) * 0.14;
    pos.x += cos(uTime * 0.4 + aPhase) * 0.1;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (180.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.45 + 0.45 * sin(uTime * 1.4 + aPhase);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float strength = pow(1.0 - dist * 2.0, 2.0);
    vec3 color = mix(uColorA, uColorB, vAlpha);
    gl_FragColor = vec4(color, strength * vAlpha * 0.85);
  }
`;

interface NeuralCoreProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  particleCount: number;
  reducedMotion: boolean;
}

function NeuralCore({
  pointerRef,
  scrollProgressRef,
  particleCount,
  reducedMotion,
}: NeuralCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const elapsedRef = useRef(0);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColorBlue: { value: new THREE.Color("#00D4FF") },
      uColorCyan: { value: new THREE.Color("#00FFF0") },
      uColorPurple: { value: new THREE.Color("#8B5CF6") },
    }),
    []
  );

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#00D4FF") },
      uColorB: { value: new THREE.Color("#8B5CF6") },
    }),
    []
  );

  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.05 + seededFloat(i * 5 + 1) * 2.55;
      const theta = seededFloat(i * 5 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededFloat(i * 5 + 3) - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.6 + seededFloat(i * 5 + 4) * 1.8;
      phases[i] = seededFloat(i * 5 + 5) * Math.PI * 2;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [particleCount]);

  useEffect(() => {
    const coreMat = coreMatRef.current;
    const particleMat = particleMatRef.current;
    return () => {
      coreMat?.dispose();
      particleMat?.dispose();
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;
    const scroll = scrollProgressRef.current;

    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = t;
      coreMatRef.current.uniforms.uScroll.value = scroll;
    }

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value = t;
    }

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.45 + t * 0.14 + scroll * 1.2;
      const targetRotX = -pointerRef.current.y * 0.3 + Math.sin(t * 0.35) * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 4, 1)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 4, 1)
      );
      const targetScale = 1 - scroll * 0.16;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, Math.min(delta * 5, 1))
      );
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y -= delta * 0.22;
      latticeRef.current.rotation.z += delta * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.24;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Holographic Shader Core (optimized subdivision for smooth 60fps scrolling) */}
      <mesh>
        <icosahedronGeometry args={[1.32, 14]} />
        <shaderMaterial
          ref={coreMatRef}
          vertexShader={CORE_VERTEX_SHADER}
          fragmentShader={CORE_FRAGMENT_SHADER}
          uniforms={coreUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Neural Wireframe Lattice */}
      <mesh ref={latticeRef}>
        <icosahedronGeometry args={[1.05, 2]} />
        <meshBasicMaterial
          color="#00FFF0"
          wireframe
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Subtle Core Nucleus */}
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.35} />
      </mesh>

      {/* Orbital Energy Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.7, 0.35, 0]}>
        <torusGeometry args={[1.95, 0.012, 16, 120]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.55} />
      </mesh>

      {/* Orbital Energy Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.5, 0.3]}>
        <torusGeometry args={[2.28, 0.01, 16, 120]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.5} />
      </mesh>

      {/* Dynamic Particle Cloud */}
      <points geometry={particleGeometry}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={PARTICLE_VERTEX_SHADER}
          fragmentShader={PARTICLE_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [inView, setInView] = useState(true);
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const heroHeight = window.innerHeight || 1;
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  if (!webglAvailable) {
    return (
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center"
        aria-hidden="true"
      >
        <div className="relative h-72 w-72 rounded-full border border-[#00D4FF]/30 bg-gradient-to-tr from-[#00D4FF]/15 via-[#8B5CF6]/15 to-[#00FFF0]/15 blur-[1px]" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 6.8 : 5.6], fov: 46 }}
        dpr={[1, isMobile ? 1.25 : 1.5]}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          if (!gl.getContext()) setWebglAvailable(false);
        }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#00D4FF" />
        <pointLight position={[-5, -4, 3]} intensity={1.1} color="#8B5CF6" />
        <NeuralCore
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          particleCount={isMobile ? 240 : 520}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
