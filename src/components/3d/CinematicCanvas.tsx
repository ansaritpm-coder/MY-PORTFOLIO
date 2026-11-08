import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

interface CinematicCanvasProps {
  currentScene: number; // 1 to 6 (or 7 for portfolio)
  scrollProgress: number; // 0 to 1 overall
  mouseX: number; // -1 to 1
  mouseY: number; // -1 to 1
}

// -------------------------------------------------------------
// Procedural Battlefield Smoke Billows
// -------------------------------------------------------------
const BattlefieldSmoke = ({ currentScene }: { currentScene: number }) => {
  const count = 75;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Smoke particle attributes
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 24,
      y: (Math.random() - 0.2) * 8,
      z: -12 + Math.random() * 22,
      scale: 2.0 + Math.random() * 3.5,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      rotation: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.005,
      vy: 0.003 + Math.random() * 0.006,
    }));
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      p.rotation += p.rotSpeed;
      p.y += p.vy * (1 + (currentScene === 4 ? 2.5 : 1)); // Faster during explosion
      p.x += p.vx;
      if (p.y > 7) {
        p.y = -2;
        p.x = (Math.random() - 0.5) * 24;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.z = p.rotation;
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  // Soft circle smoke texture
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(40, 35, 30, 0.45)');
    grad.addColorStop(0.5, 'rgba(25, 20, 18, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <planeGeometry args={[1.5, 1.5]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={currentScene === 4 ? 0.75 : 0.45}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </instancedMesh>
  );
};

// -------------------------------------------------------------
// Glowing Fire Embers & Floating Sparks
// -------------------------------------------------------------
const FireEmbers = ({ currentScene }: { currentScene: number }) => {
  const count = 220;
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sca = new Float32Array(count);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = -3 + Math.random() * 10;
      pos[i * 3 + 2] = -8 + Math.random() * 16;
      sca[i] = 1.0 + Math.random() * 2.5;
      spd[i] = 0.015 + Math.random() * 0.035;
    }
    return [pos, sca, spd];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * (currentScene === 4 ? 3.0 : 1.2);
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 1.5) * 0.01;

      if (arr[i * 3 + 1] > 6) {
        arr[i * 3 + 1] = -3;
        arr[i * 3] = (Math.random() - 0.5) * 20;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color={currentScene === 4 ? '#FF8800' : '#FFAA00'}
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// -------------------------------------------------------------
// Scene 2: Glowing 3D Ballistic Bullet with Golden Tracer Trail
// -------------------------------------------------------------
const BallisticBullet = ({ active }: { active: boolean }) => {
  const bulletRef = useRef<THREE.Group>(null);
  const tracerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, size }) => {
    if (!bulletRef.current) return;
    if (!active) {
      bulletRef.current.position.set(-10, -10, 0);
      return;
    }

    const isMobile = size.width < 768;
    // Slow motion bullet flight across screen
    const t = (clock.getElapsedTime() * 0.6) % 3.0; // 0 to 3 seconds cycle
    const startX = isMobile ? -3.5 : -6;
    const spanX = isMobile ? 5.8 : 8.4;
    const x = startX + (t / 3.0) * spanX;
    const y = isMobile ? 0.2 - t * 0.05 : 0.4 - t * 0.1;
    const z = 2.5;

    bulletRef.current.position.set(x, y, z);

    if (tracerRef.current) {
      const scale = 1.0 + Math.sin(clock.getElapsedTime() * 20) * 0.15;
      tracerRef.current.scale.set(scale, scale, 1);
    }
  });

  return (
    <group ref={bulletRef}>
      {/* 3D Bullet Body */}
      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.35, 16]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.95}
          roughness={0.2}
          emissive="#FF8800"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* Aerodynamic Bullet Tip */}
      <mesh position={[0.22, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.07, 0.18, 16]} />
        <meshStandardMaterial
          color="#FFE57F"
          metalness={0.9}
          roughness={0.15}
          emissive="#FFAA00"
          emissiveIntensity={0.8}
        />
      </mesh>
      {/* Golden Glowing Tracer Trail */}
      <mesh ref={tracerRef} position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.16, 1.4, 16]} />
        <meshBasicMaterial
          color="#FF7700"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Point Light emitted from glowing bullet */}
      <pointLight color="#FFAA00" intensity={4} distance={4} />
    </group>
  );
};

// -------------------------------------------------------------
// Scene 4: Stylized Cinematic Explosion Sequence
// -------------------------------------------------------------
const ExplosionEffect = ({ active }: { active: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (!active) {
      groupRef.current.scale.set(0.001, 0.001, 0.001);
      if (lightRef.current) lightRef.current.intensity = 0;
      return;
    }

    const t = (clock.getElapsedTime() * 0.8) % 2.5; // loop explosion pulse
    const scale = Math.min(2.8, 0.5 + t * 2.2);
    groupRef.current.scale.set(scale, scale, scale);

    if (shockwaveRef.current) {
      const swScale = 0.5 + t * 4.0;
      shockwaveRef.current.scale.set(swScale, swScale, swScale);
      (shockwaveRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 - t * 0.4);
    }

    if (lightRef.current) {
      lightRef.current.intensity = Math.max(0, 12 - t * 4.5);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.5, -1]}>
      {/* Central Fireball Core */}
      <mesh>
        <sphereGeometry args={[1.2, 24, 24]} />
        <meshBasicMaterial color="#FF5500" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Outer Fire Cloud */}
      <mesh scale={[1.4, 1.4, 1.4]}>
        <sphereGeometry args={[1.3, 16, 16]} />
        <meshBasicMaterial color="#FFAA00" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Expanding Shockwave Ring */}
      <mesh ref={shockwaveRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <ringGeometry args={[1.2, 1.6, 32]} />
        <meshBasicMaterial color="#FF3300" transparent opacity={0.7} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      {/* Massive Fire Light Flash */}
      <pointLight ref={lightRef} color="#FF4500" intensity={12} distance={15} />
    </group>
  );
};

// -------------------------------------------------------------
// Scene 4: 3D ZaraxDigital Logo Emblem
// -------------------------------------------------------------
const ZaraxDigitalEmblem = ({ active }: { active: boolean }) => {
  const logoTexture = useLoader(THREE.TextureLoader, '/assets/zarax-logo.jpg');
  const meshRef = useRef<THREE.Group>(null);

  useFrame(({ clock, size }) => {
    if (!meshRef.current) return;
    if (!active) {
      meshRef.current.scale.set(0.001, 0.001, 0.001);
      return;
    }
    const isMobile = size.width < 768;
    const targetScale = isMobile ? 0.75 : 1.2;
    const t = clock.getElapsedTime();
    // Dramatic scale up and slight heroic float
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);
    meshRef.current.rotation.y = Math.sin(t * 1.5) * 0.12;
    meshRef.current.rotation.x = Math.cos(t * 1.2) * 0.06;
  });

  return (
    <group ref={meshRef} position={[0, 0.8, 1.8]}>
      {/* 3D Framed Emblem Card */}
      <mesh>
        <boxGeometry args={[3.2, 2.2, 0.12]} />
        <meshStandardMaterial
          map={logoTexture}
          metalness={0.8}
          roughness={0.25}
          emissive="#004466"
          emissiveIntensity={0.2}
        />
      </mesh>
      {/* Neon Cyan Outer Border Frame */}
      <mesh position={[0, 0, 0.07]}>
        <ringGeometry args={[1.75, 1.82, 4]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Cyan Backlight Glow */}
      <pointLight color="#00F0FF" intensity={3} distance={5} position={[0, 0, 0.5]} />
    </group>
  );
};

// -------------------------------------------------------------
// Scene 6: Supersonic Fighter Jet Aircraft with Plasma Trails
// -------------------------------------------------------------
const FighterJetAircraft = ({ active }: { active: boolean }) => {
  const jetRef = useRef<THREE.Group>(null);
  const flameLeftRef = useRef<THREE.Mesh>(null);
  const flameRightRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!jetRef.current) return;
    if (!active) {
      jetRef.current.position.set(-25, 15, -15);
      return;
    }

    // High speed flyby across the sky
    const t = (clock.getElapsedTime() * 0.5) % 3.5;
    const progress = t / 3.5;
    const x = -20 + progress * 42;
    const y = 3.5 + Math.sin(progress * Math.PI) * 1.2;
    const z = -6 + progress * 4;

    jetRef.current.position.set(x, y, z);
    jetRef.current.rotation.set(-0.1, Math.PI / 2.3, 0.35);

    // Afterburner flicker
    const flicker = 0.9 + Math.sin(clock.getElapsedTime() * 45) * 0.2;
    if (flameLeftRef.current) flameLeftRef.current.scale.set(flicker, flicker, flicker * 1.3);
    if (flameRightRef.current) flameRightRef.current.scale.set(flicker, flicker, flicker * 1.3);
  });

  return (
    <group ref={jetRef}>
      {/* Fuselage */}
      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.42, 4.2, 12]} />
        <meshStandardMaterial color="#1f2824" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* Cockpit Canopy */}
      <mesh position={[0.7, 0.25, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <sphereGeometry args={[0.26, 12, 12]} />
        <meshStandardMaterial color="#00E5FF" metalness={0.95} roughness={0.1} emissive="#004455" />
      </mesh>
      {/* Delta Wings */}
      <mesh position={[-0.4, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <bufferGeometry>
          {/* Delta Wing Coordinates */}
          <bufferAttribute
            attach="attributes-position"
            count={6}
            array={new Float32Array([
              1.2, 0, 0,
              -1.5, 2.5, 0,
              -1.5, 0, 0,
              1.2, 0, 0,
              -1.5, 0, 0,
              -1.5, -2.5, 0,
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <meshStandardMaterial color="#2d3a33" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {/* Twin Canted Vertical Stabilizers (Fins) */}
      <mesh position={[-1.4, 0.5, 0.6]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[1.0, 0.7, 0.05]} />
        <meshStandardMaterial color="#1a231e" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-1.4, 0.5, -0.6]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[1.0, 0.7, 0.05]} />
        <meshStandardMaterial color="#1a231e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Twin Afterburner Flame Cones (Orange & Cyan Plasma) */}
      <mesh ref={flameLeftRef} position={[-2.4, 0, 0.35]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.22, 1.8, 12]} />
        <meshBasicMaterial color="#FF6600" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={flameRightRef} position={[-2.4, 0, -0.35]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.22, 1.8, 12]} />
        <meshBasicMaterial color="#FF6600" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Plasma Light from Afterburner */}
      <pointLight color="#FF5500" intensity={6} distance={8} position={[-2.4, 0, 0]} />
    </group>
  );
};

// -------------------------------------------------------------
// Indian Army Soldier Model (Featuring Thameemul Ansari)
// -------------------------------------------------------------
const IndianArmySoldier = ({
  currentScene,
  mouseX,
  mouseY,
}: {
  currentScene: number;
  mouseX: number;
  mouseY: number;
}) => {
  const soldierTexture = useLoader(THREE.TextureLoader, '/assets/soldier-hero.jpg');
  const soldierGroup = useRef<THREE.Group>(null);

  useFrame(({ clock, size }) => {
    if (!soldierGroup.current) return;
    const t = clock.getElapsedTime();
    const isMobile = size.width < 768;

    // Subtle breathing / walking bob
    const bob = Math.sin(t * (currentScene >= 5 ? 4.5 : 1.8)) * 0.03;

    // Camera/Scene based placement
    let targetX = 0;
    let targetY = isMobile ? -0.2 + bob : -0.4 + bob;
    let targetZ = isMobile ? 0.2 : 0.5;
    let targetScale = isMobile ? 2.8 : 3.6;

    if (currentScene === 1) {
      // Scene 1: Standing in battlefield holding rifle
      targetX = 0;
      targetZ = isMobile ? 0.0 : 0.2;
    } else if (currentScene === 2) {
      // Scene 2: Firing stance shifted slightly left
      targetX = isMobile ? -0.4 : -1.2;
      targetZ = isMobile ? 0.3 : 0.6;
    } else if (currentScene === 3) {
      // Scene 3: Ground level perspective
      targetX = 0;
      targetY = isMobile ? -0.5 + bob : -0.7 + bob;
      targetZ = isMobile ? 0.6 : 1.0;
    } else if (currentScene === 4) {
      // Scene 4: Taking cover during explosion
      targetX = isMobile ? 0.8 : 1.4;
      targetY = isMobile ? -0.7 + bob : -0.9 + bob;
      targetZ = isMobile ? 0.2 : 0.4;
    } else if (currentScene === 5 || currentScene === 6) {
      // Scene 5 & 6: Marching forward proudly towards camera!
      targetX = 0;
      targetY = isMobile ? -0.1 + bob : -0.3 + bob;
      targetZ = isMobile ? 0.8 : 1.2;
      targetScale = isMobile ? 3.1 : 3.9;
    }

    soldierGroup.current.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.08);
    soldierGroup.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

    // Subtle 3D mouse parallax rotation
    soldierGroup.current.rotation.y = mouseX * 0.15;
    soldierGroup.current.rotation.x = -mouseY * 0.08;
  });

  return (
    <group ref={soldierGroup}>
      {/* 3D Soldier Plane with High Resolution Texture */}
      <mesh position={[0, 0.4, 0]}>
        <planeGeometry args={[1.4, 1.85]} />
        <meshStandardMaterial
          map={soldierTexture}
          roughness={0.4}
          metalness={0.15}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Dramatic Orange Rim Light (simulating distant war fire) */}
      <pointLight color="#FF5500" intensity={2.8} distance={4} position={[1.5, 0.5, 0.8]} />
      {/* Cool Tactical Blue/Cyan Rim Light (simulating night battlefield) */}
      <pointLight color="#0088FF" intensity={1.8} distance={4} position={[-1.5, 0.8, 0.5]} />
    </group>
  );
};

// -------------------------------------------------------------
// Battlefield Scorched Ground & Distant Vehicle Silhouettes
// -------------------------------------------------------------
const BattlefieldGround = () => {
  return (
    <group position={[0, -2.2, 0]}>
      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60, 16, 16]} />
        <meshStandardMaterial
          color="#0d120f"
          roughness={0.9}
          metalness={0.2}
        />
      </mesh>

      {/* Burning armored vehicle silhouette 1 (Distant Left) */}
      <group position={[-9, 0.6, -10]}>
        <mesh>
          <boxGeometry args={[3.2, 1.2, 1.8]} />
          <meshStandardMaterial color="#080a09" />
        </mesh>
        <pointLight color="#FF4500" intensity={4} distance={9} position={[0, 1, 0]} />
      </group>

      {/* Burning armored vehicle silhouette 2 (Distant Right) */}
      <group position={[11, 0.6, -14]}>
        <mesh>
          <boxGeometry args={[3.8, 1.4, 2.0]} />
          <meshStandardMaterial color="#080a09" />
        </mesh>
        <pointLight color="#FF6600" intensity={5} distance={10} position={[0, 1, 0]} />
      </group>
    </group>
  );
};

// -------------------------------------------------------------
// Cinematic Camera Controller with Lerp & Mouse Parallax
// -------------------------------------------------------------
const CameraRig = ({
  currentScene,
  mouseX,
  mouseY,
}: {
  currentScene: number;
  mouseX: number;
  mouseY: number;
}) => {
  useFrame(({ camera, size }) => {
    const isMobile = size.width < 768;
    const mobileZOffset = isMobile ? Math.min(1.4, (768 - size.width) / 280) : 0;

    // Determine scene camera position
    let targetX = mouseX * (isMobile ? 0.3 : 0.6);
    let targetY = 0.2 - mouseY * (isMobile ? 0.2 : 0.4);
    let targetZ = 4.2 + mobileZOffset;

    if (currentScene === 1) {
      // War Introduction: Dolly towards soldier
      targetZ = 4.0 + mobileZOffset;
    } else if (currentScene === 2) {
      // Degree Reveal: Tracking bullet view
      targetX = (isMobile ? -0.2 : -0.5) + mouseX * 0.3;
      targetZ = 3.6 + mobileZOffset;
    } else if (currentScene === 3) {
      // Full Stack Developer: Ground-level shot
      targetY = isMobile ? -0.9 : -1.2;
      targetZ = 3.2 + mobileZOffset;
    } else if (currentScene === 4) {
      // Explosion: Pull back slightly for big impact
      targetZ = 4.6 + mobileZOffset;
    } else if (currentScene === 5) {
      // Face and Name Reveal: Heroic medium-close shot
      targetY = 0.1;
      targetZ = 3.4 + mobileZOffset;
    } else if (currentScene === 6) {
      // Skills & Jet: Wide cinematic angle
      targetY = 0.3;
      targetZ = 4.2 + mobileZOffset;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.lookAt(0, targetY * 0.3, 0);
  });

  return null;
};

// -------------------------------------------------------------
// Main 3D Cinematic Canvas Export
// -------------------------------------------------------------
export const CinematicCanvas: React.FC<CinematicCanvasProps> = ({
  currentScene,
  scrollProgress,
  mouseX,
  mouseY,
}) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 48 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#050706');
          scene.fog = new THREE.FogExp2('#050706', 0.07);
        }}
      >
        <CameraRig currentScene={currentScene} mouseX={mouseX} mouseY={mouseY} />

        {/* Cinematic Ambient & Directional Battlefield Lighting */}
        <ambientLight intensity={0.25} color="#1c2b20" />
        <directionalLight position={[5, 8, 4]} intensity={0.8} color="#FF7700" />
        <directionalLight position={[-5, 5, 2]} intensity={0.5} color="#4488FF" />

        {/* 3D Battlefield Components */}
        <BattlefieldGround />
        <BattlefieldSmoke currentScene={currentScene} />
        <FireEmbers currentScene={currentScene} />
        <IndianArmySoldier currentScene={currentScene} mouseX={mouseX} mouseY={mouseY} />

        {/* Dynamic Props for Specific Scenes */}
        <BallisticBullet active={currentScene === 2} />
        <ExplosionEffect active={currentScene === 4} />
        <ZaraxDigitalEmblem active={currentScene === 4} />
        <FighterJetAircraft active={currentScene === 6} />
      </Canvas>
    </div>
  );
};
