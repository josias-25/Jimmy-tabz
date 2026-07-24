"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BRAND_VIDEO } from "../BrandVideo";

/* Shared pointer/gyro state, written by listeners and read per-frame. */
const input = { x: 0, y: 0, scroll: 0 };

function useInputListeners() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      input.scroll = Math.min(1, window.scrollY / window.innerHeight);
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      input.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      input.y = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("deviceorientation", onOrient, true);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("deviceorientation", onOrient, true);
    };
  }, []);
}

function Vinyl({ position, speed = 1 }: { position: [number, number, number]; speed?: number }) {
  const disc = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (disc.current) disc.current.rotation.y += dt * 2.2 * speed;
  });
  return (
    <group position={position} rotation={[-0.28, 0, 0]}>
      <group ref={disc}>
        {/* record */}
        <mesh castShadow>
          <cylinderGeometry args={[1.05, 1.05, 0.045, 64]} />
          <meshStandardMaterial color="#0c0c10" roughness={0.35} metalness={0.65} />
        </mesh>
        {/* grooves */}
        {[0.55, 0.7, 0.85, 0.98].map((r) => (
          <mesh key={r} position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r - 0.012, r, 64]} />
            <meshBasicMaterial color="#26262e" side={THREE.DoubleSide} />
          </mesh>
        ))}
        {/* label */}
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.01, 48]} />
          <meshStandardMaterial color="#e11d48" roughness={0.4} emissive="#e11d48" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 24]} />
          <meshStandardMaterial color="#c3c7d1" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      {/* platter */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.22, 1.28, 0.09, 64]} />
        <meshStandardMaterial color="#1b1b22" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* tonearm */}
      <group position={[1.05, 0.06, -0.75]} rotation={[0, -0.6, 0]}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 0.16, 16]} />
          <meshStandardMaterial color="#c3c7d1" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[-0.55, 0.05, 0.35]} rotation={[0, 0.56, 0.06]}>
          <boxGeometry args={[1.35, 0.04, 0.05]} />
          <meshStandardMaterial color="#9aa0ad" metalness={0.85} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * The LED wall behind the booth, playing DJ Jimmy Tabz's gold logo animation
 * on loop — the way a real club stage carries the artist's visuals. The clip
 * has no audio track, so it autoplays silently everywhere.
 */
function VideoWall() {
  const video = useMemo(() => {
    const el = document.createElement("video");
    // Offer WebM first, MP4 second — same order as the DOM player. Some
    // browsers ship without H.264, and a single mp4 src decodes to black there.
    for (const [src, type] of [
      [BRAND_VIDEO.webm, "video/webm"],
      [BRAND_VIDEO.mp4, "video/mp4"],
    ]) {
      const s = document.createElement("source");
      s.src = src;
      s.type = type;
      el.appendChild(s);
    }
    el.loop = true;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("muted", "");
    el.preload = "auto";
    el.crossOrigin = "anonymous";
    // Browsers only decode frames for elements attached to the document —
    // a detached element yields a black texture (and iOS Safari refuses
    // outright). Keep it in the DOM but visually inert.
    el.style.cssText =
      "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;z-index:-1;";
    document.body.appendChild(el);
    el.load();
    el.play().catch(() => {});
    return el;
  }, []);

  const texture = useMemo(() => {
    const t = new THREE.VideoTexture(video);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    return t;
  }, [video]);

  useEffect(() => {
    // Some browsers block the first play() until the element is ready.
    const retry = () => video.play().catch(() => {});
    video.addEventListener("canplay", retry);
    return () => {
      video.removeEventListener("canplay", retry);
      texture.dispose();
      video.pause();
      video.replaceChildren();
      video.load();
      video.remove();
    };
  }, [texture, video]);

  return (
    <group position={[0, 1.5, -6.6]}>
      {/* screen */}
      <mesh>
        <planeGeometry args={[20, 11.25]} />
        <meshBasicMaterial map={texture} toneMapped={false} fog={false} />
      </mesh>
      {/* bezel so it reads as a fixture, not a hole in space */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[20.6, 11.85]} />
        <meshBasicMaterial color="#15151c" fog={false} />
      </mesh>
      {/* soft spill of light from the screen onto the room */}
      <pointLight position={[0, -1, 1.5]} intensity={26} color="#d8a24a" distance={14} />
    </group>
  );
}

function Booth() {
  return (
    <group position={[0, -1.35, 0]}>
      {/* table */}
      <mesh receiveShadow>
        <boxGeometry args={[6.4, 0.22, 2.6]} />
        <meshStandardMaterial color="#101014" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* front panel with glow strip */}
      <mesh position={[0, -0.85, 1.18]}>
        <boxGeometry args={[6.4, 1.5, 0.12]} />
        <meshStandardMaterial color="#0c0c10" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.32, 1.26]}>
        <boxGeometry args={[6.2, 0.05, 0.02]} />
        <meshBasicMaterial color="#e11d48" toneMapped={false} />
      </mesh>
      {/* mixer */}
      <group position={[0, 0.22, 0.15]}>
        <mesh castShadow>
          <boxGeometry args={[1.7, 0.18, 1.5]} />
          <meshStandardMaterial color="#17171d" metalness={0.7} roughness={0.35} />
        </mesh>
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} position={[-0.55 + i * 0.37, 0.12, 0.3]}>
            <boxGeometry args={[0.06, 0.05, 0.5]} />
            <meshStandardMaterial color="#2b2b34" roughness={0.5} />
          </mesh>
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={`k${i}`} position={[-0.63 + (i % 4) * 0.42, 0.13, -0.35 - Math.floor(i / 4) * 0.3]}>
            <cylinderGeometry args={[0.05, 0.05, 0.06, 16]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#e11d48" : i % 3 === 1 ? "#7c3aed" : "#c3c7d1"}
              emissive={i % 3 === 0 ? "#e11d48" : i % 3 === 1 ? "#7c3aed" : "#000000"}
              emissiveIntensity={0.5}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Audio-inspired equalizer bars behind the booth. */
function EqBars() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const COUNT = 24;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const h = 0.35 + Math.abs(Math.sin(t * 2.1 + i * 0.55) * Math.cos(t * 0.9 + i)) * 1.9;
      m.scale.y = h;
      m.position.y = -1.1 + h / 2;
    });
  });
  const colors = useMemo(
    () => Array.from({ length: COUNT }, (_, i) => new THREE.Color().setHSL(0.83 - (i / COUNT) * 0.28, 0.85, 0.55)),
    []
  );
  return (
    <group position={[0, 0, -3.4]}>
      {Array.from({ length: COUNT }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={[(i - COUNT / 2 + 0.5) * 0.42, -0.5, 0]}
        >
          <boxGeometry args={[0.22, 1, 0.22]} />
          <meshStandardMaterial
            color={colors[i]}
            emissive={colors[i]}
            emissiveIntensity={0.8}
            toneMapped={false}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Floating music particles. */
function Particles({ count = 350 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = Math.random() * 8 - 2.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    return arr;
  }, [count]);
  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.02;
    }
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#c084fc" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Floating speakers + headphones silhouettes. */
function FloatingGear() {
  const g1 = useRef<THREE.Group>(null);
  const g2 = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (g1.current) {
      g1.current.position.y = 0.6 + Math.sin(t * 0.7) * 0.25;
      g1.current.rotation.y = t * 0.3;
    }
    if (g2.current) {
      g2.current.position.y = 0.9 + Math.cos(t * 0.55) * 0.3;
      g2.current.rotation.y = -t * 0.25;
    }
  });
  return (
    <>
      <group ref={g1} position={[-4.4, 0.6, -1.6]}>
        {/* light enough to read as a cabinet rather than a hole punched in
            the LED wall behind it */}
        <mesh castShadow>
          <boxGeometry args={[0.9, 1.35, 0.75]} />
          <meshStandardMaterial color="#3c3c48" metalness={0.75} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.2, 0.39]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.05, 32]} />
          <meshStandardMaterial color="#1f1f27" emissive="#7c3aed" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0.42, 0.39]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.05, 24]} />
          <meshStandardMaterial color="#1f1f27" emissive="#e11d48" emissiveIntensity={0.4} />
        </mesh>
      </group>
      <group ref={g2} position={[4.5, 0.9, -1.9]}>
        {/* headphones */}
        <mesh rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.55, 0.07, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#c3c7d1" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[-0.55, -0.1, 0]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial color="#17171d" emissive="#e11d48" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0.55, -0.1, 0]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial color="#17171d" emissive="#7c3aed" emissiveIntensity={0.25} />
        </mesh>
      </group>
    </>
  );
}

/** Sweeping concert lasers. */
function Lasers() {
  const l1 = useRef<THREE.Mesh>(null);
  const l2 = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (l1.current) l1.current.rotation.z = 0.6 + Math.sin(t * 0.6) * 0.5;
    if (l2.current) l2.current.rotation.z = -0.6 + Math.cos(t * 0.5) * 0.5;
  });
  const mat = (color: string) => (
    <meshBasicMaterial color={color} transparent opacity={0.14} toneMapped={false} side={THREE.DoubleSide} depthWrite={false} />
  );
  return (
    <>
      <mesh ref={l1} position={[-5, 4.5, -4]}>
        <planeGeometry args={[0.09, 16]} />
        {mat("#e11d48")}
      </mesh>
      <mesh ref={l2} position={[5, 4.5, -4]}>
        <planeGeometry args={[0.09, 16]} />
        {mat("#7c3aed")}
      </mesh>
    </>
  );
}

/** Camera rig: parallax from pointer/gyro + zoom-in on scroll. */
function Rig() {
  const { camera } = useThree();
  useFrame(() => {
    const targetX = input.x * 0.9;
    const targetY = 1.1 - input.y * 0.5;
    const targetZ = 7.2 - input.scroll * 2.6;
    camera.position.x += (targetX - camera.position.x) * 0.045;
    camera.position.y += (targetY - camera.position.y) * 0.045;
    camera.position.z += (targetZ - camera.position.z) * 0.06;
    camera.lookAt(0, -0.2, 0);
  });
  return null;
}

function SceneContents() {
  useInputListeners();
  return (
    <>
      <color attach="background" args={["#08080a"]} />
      <fog attach="fog" args={["#08080a", 9, 20]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[-6, 7, 4]} angle={0.5} penumbra={0.8} intensity={90} color="#e11d48" castShadow />
      <spotLight position={[6, 7, 4]} angle={0.5} penumbra={0.8} intensity={90} color="#7c3aed" />
      <pointLight position={[0, 2.5, 3]} intensity={22} color="#22d3ee" />
      <VideoWall />
      <Booth />
      <Vinyl position={[-1.85, -1.02, 0.15]} speed={1} />
      <Vinyl position={[1.85, -1.02, 0.15]} speed={1.25} />
      <EqBars />
      <Particles />
      <FloatingGear />
      <Lasers />
      {/* floor reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.62, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#060608" metalness={0.7} roughness={0.35} />
      </mesh>
      <Rig />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.1, 7.2], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-hidden
      className="!absolute inset-0"
    >
      <SceneContents />
    </Canvas>
  );
}
