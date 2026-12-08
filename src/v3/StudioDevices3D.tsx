import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '@remotion/three';
import { Environment, Lightformer } from '@react-three/drei';
import { continueRender, delayRender, staticFile } from 'remotion';
import { useThree } from '@react-three/fiber';
import { BEATS, V3_HEIGHT, V3_WIDTH } from './timeline';
import { EASE, lerp, prog } from './easing';

/**
 * Helper to create a 2D rounded-rectangle THREE.Shape centered at (0, 0).
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/**
 * Generates a soft, deterministic, photographic studio contact shadow texture.
 */
function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.06, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, 'rgba(10, 18, 42, 0.34)');
  grad.addColorStop(0.38, 'rgba(10, 18, 42, 0.16)');
  grad.addColorStop(0.72, 'rgba(10, 18, 42, 0.04)');
  grad.addColorStop(1, 'rgba(10, 18, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural CAD-grade MacBook Pro 14" (Space Silver anodized aluminium)
 * Mapped with 16:10 daylight-balanced eFlow desktop screen texture.
 */
const MacBookPro: React.FC<{
  screenTexture: THREE.Texture;
  position: [number, number, number];
  rotation: [number, number, number];
  lidOpenRad: number;
}> = ({ screenTexture, position, rotation, lidOpenRad }) => {
  const W = 3.24;
  const D = 2.24;
  const baseThick = 0.095;
  const lidThick = 0.042;
  const screenW = 3.04;
  const screenH = 1.90; // Exact 16:10 ratio matching 2400x1500 UI plate

  const { baseGeo, lidGeo, bezelGeo, trackpadGeo, keyRows } = useMemo(() => {
    const baseShape = createRoundedRectShape(W, D, 0.16);
    const baseG = new THREE.ExtrudeGeometry(baseShape, {
      depth: baseThick,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 5,
      curveSegments: 24,
    });
    baseG.rotateX(-Math.PI / 2);

    const lidShape = createRoundedRectShape(W, D * 0.965, 0.15);
    const lidG = new THREE.ExtrudeGeometry(lidShape, {
      depth: lidThick,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 24,
    });

    const bezelShape = createRoundedRectShape(W - 0.06, D * 0.965 - 0.06, 0.12);
    const bezelG = new THREE.ShapeGeometry(bezelShape, 20);

    const tpShape = createRoundedRectShape(1.06, 0.66, 0.04);
    const tpG = new THREE.ShapeGeometry(tpShape, 12);

    // Subtle 5-row precision scissor keyboard layout
    const rows: Array<{ x: number; z: number; w: number; d: number }> = [];
    const kbW = 2.66;
    const startZ = -0.78;
    const rowStep = 0.195;
    const counts = [14, 14, 13, 12, 8];
    counts.forEach((cnt, rIdx) => {
      const gap = 0.028;
      const keyW = (kbW - gap * (cnt - 1)) / cnt;
      for (let c = 0; c < cnt; c++) {
        // Make spacebar wider on bottom row
        if (rIdx === 4 && c >= 2 && c <= 5) {
          if (c === 2) {
            const spaceW = keyW * 4 + gap * 3;
            const x = -kbW / 2 + 2 * (keyW + gap) + spaceW / 2;
            rows.push({ x, z: startZ + rIdx * rowStep, w: spaceW, d: 0.155 });
          }
          continue;
        }
        const x = -kbW / 2 + c * (keyW + gap) + keyW / 2;
        rows.push({ x, z: startZ + rIdx * rowStep, w: keyW, d: 0.155 });
      }
    });

    return {
      baseGeo: baseG,
      lidGeo: lidG,
      bezelGeo: bezelG,
      trackpadGeo: tpG,
      keyRows: rows,
    };
  }, []);

  const aluminiumMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#DCE1E8',
        metalness: 0.78,
        roughness: 0.28,
      }),
    [],
  );

  const darkTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#181C24',
        metalness: 0.35,
        roughness: 0.45,
      }),
    [],
  );

  const keyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1B1F29',
        metalness: 0.15,
        roughness: 0.65,
      }),
    [],
  );

  const lidHeight = D * 0.965;

  return (
    <group position={position} rotation={rotation}>
      {/* Unibody Aluminium Base */}
      <mesh geometry={baseGeo} material={aluminiumMat} position={[0, 0, 0]} />

      {/* Recessed Keyboard Well */}
      <mesh position={[0, baseThick + 0.017, -0.37]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.76, 1.06]} />
        <meshStandardMaterial color="#232834" metalness={0.2} roughness={0.62} />
      </mesh>

      {/* Precision Scissor Keys */}
      {keyRows.map((k, idx) => (
        <mesh key={idx} position={[k.x, baseThick + 0.024, k.z]} material={keyMat}>
          <boxGeometry args={[k.w, 0.014, k.d]} />
        </mesh>
      ))}

      {/* Glass Force Touch Trackpad */}
      <mesh
        geometry={trackpadGeo}
        position={[0, baseThick + 0.0175, 0.56]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color="#CDD3DC" metalness={0.62} roughness={0.22} />
      </mesh>

      {/* Subtle Front Opening Lip Notch */}
      <mesh position={[0, baseThick + 0.008, D / 2 + 0.008]}>
        <boxGeometry args={[0.52, 0.022, 0.02]} />
        <meshStandardMaterial color="#B5BDC8" metalness={0.7} roughness={0.32} />
      </mesh>

      {/* Hinge Barrel */}
      <mesh position={[0, baseThick + 0.018, -D / 2 + 0.06]} rotation={[0, 0, Math.PI / 2]} material={darkTrimMat}>
        <cylinderGeometry args={[0.036, 0.036, 2.32, 20]} />
      </mesh>

      {/* Hinged Display Assembly */}
      <group position={[0, baseThick + 0.025, -D / 2 + 0.05]} rotation={[-(Math.PI / 2 - lidOpenRad), 0, 0]}>
        {/* Aluminium Lid Shell */}
        <mesh geometry={lidGeo} material={aluminiumMat} position={[0, lidHeight / 2, -lidThick]} />

        {/* Gloss Black Glass Bezel */}
        <mesh geometry={bezelGeo} position={[0, lidHeight / 2, 0.013]}>
          <meshStandardMaterial color="#0A0D14" metalness={0.1} roughness={0.18} />
        </mesh>

        {/* Crisp, Non-Overexposed eFlow Web Display */}
        <mesh position={[0, lidHeight / 2 + 0.015, 0.016]}>
          <planeGeometry args={[screenW, screenH]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>

        {/* Authentic Top Camera Notch */}
        <mesh position={[0, lidHeight / 2 + screenH / 2 - 0.022, 0.018]}>
          <boxGeometry args={[0.38, 0.062, 0.004]} />
          <meshBasicMaterial color="#0A0D14" />
        </mesh>
        {/* Tiny Camera Lens Dot */}
        <mesh position={[0, lidHeight / 2 + screenH / 2 - 0.022, 0.021]}>
          <circleGeometry args={[0.011, 16]} />
          <meshStandardMaterial color="#1E2B45" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Procedural CAD-grade iPhone 15 Pro Max (Natural Titanium bevelled frame + Dynamic Island)
 * Mapped with native Host Grotesk eFlow mobile Main table screen texture.
 */
const IPhonePro: React.FC<{
  screenTexture: THREE.Texture;
  position: [number, number, number];
  rotation: [number, number, number];
}> = ({ screenTexture, position, rotation }) => {
  const W = 1.04;
  const H = 2.16;
  const thick = 0.088;
  const screenW = 0.945;
  const screenH = 2.045; // Matches 1170x2532 (0.462 aspect)

  const { bodyGeo, frontGlassGeo, screenShapeGeo, islandGeo } = useMemo(() => {
    const bodyS = createRoundedRectShape(W, H, 0.165);
    const bodyG = new THREE.ExtrudeGeometry(bodyS, {
      depth: thick,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 5,
      curveSegments: 28,
    });

    const frontS = createRoundedRectShape(W - 0.025, H - 0.025, 0.15);
    const frontG = new THREE.ShapeGeometry(frontS, 24);

    // Rounded-corner UV-mapped screen plane
    const screenS = createRoundedRectShape(screenW, screenH, 0.12);
    const screenG = new THREE.ShapeGeometry(screenS, 24);
    // Normalize UVs cleanly to [0, 1] for ShapeGeometry
    const posAttr = screenG.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      uvs[i * 2] = (px + screenW / 2) / screenW;
      uvs[i * 2 + 1] = (py + screenH / 2) / screenH;
    }
    screenG.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    const islandS = createRoundedRectShape(0.24, 0.064, 0.032);
    const islandG = new THREE.ShapeGeometry(islandS, 16);

    return {
      bodyGeo: bodyG,
      frontGlassGeo: frontG,
      screenShapeGeo: screenG,
      islandGeo: islandG,
    };
  }, []);

  const titaniumMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C7C3BC',
        metalness: 0.82,
        roughness: 0.30,
      }),
    [],
  );

  return (
    <group position={position} rotation={rotation}>
      {/* Natural Titanium Unibody Frame */}
      <mesh geometry={bodyGeo} material={titaniumMat} position={[0, 0, -thick / 2]} />

      {/* Machined Side Buttons */}
      <mesh position={[W / 2 + 0.018, 0.24, 0]} material={titaniumMat}>
        <boxGeometry args={[0.016, 0.26, 0.032]} />
      </mesh>
      <mesh position={[-W / 2 - 0.018, 0.36, 0]} material={titaniumMat}>
        <boxGeometry args={[0.016, 0.16, 0.032]} />
      </mesh>
      <mesh position={[-W / 2 - 0.018, 0.14, 0]} material={titaniumMat}>
        <boxGeometry args={[0.016, 0.16, 0.032]} />
      </mesh>

      {/* Deep Black Front Glass Bezel */}
      <mesh geometry={frontGlassGeo} position={[0, 0, thick / 2 + 0.019]}>
        <meshStandardMaterial color="#0A0C12" metalness={0.12} roughness={0.16} />
      </mesh>

      {/* Crisp, Non-Overexposed Native Mobile UI */}
      <mesh geometry={screenShapeGeo} position={[0, 0, thick / 2 + 0.022]}>
        <meshBasicMaterial map={screenTexture} toneMapped={false} />
      </mesh>

      {/* Dynamic Island Pill */}
      <mesh geometry={islandGeo} position={[0, screenH / 2 - 0.088, thick / 2 + 0.025]}>
        <meshBasicMaterial color="#07090D" />
      </mesh>
    </group>
  );
};

/**
 * Deterministic camera + hardware choreography for Scene 5 (f905 -> f1052).
 */
const StudioStageContent: React.FC<{
  frame: number;
  desktopTex: THREE.Texture;
  mobileTex: THREE.Texture;
}> = ({ frame, desktopTex, mobileTex }) => {
  const { camera } = useThree();
  const shadowTex = useMemo(() => createSoftShadowTexture(), []);

  // Frame-driven choreography synced to BEATS.s5Start (905) and BEATS.phoneEnter (959)
  const pullBackT = prog(frame, BEATS.s5Start, BEATS.s5Start + 96, EASE.camera);
  const phoneInT = prog(frame, BEATS.phoneEnter - 6, BEATS.phoneEnter + 56, EASE.appleOut);
  const ambientDrift = prog(frame, BEATS.s5Start, BEATS.s6Start, EASE.linear);

  // Camera starts on MacBook display, pulls smoothly back into a spacious Apple-studio 3/4 hero shot
  // Devices sit cleanly in the lower 72% of frame so upper editorial headline has pure negative space
  const camX = lerp(-0.26, -0.10, pullBackT) + lerp(0, 0.14, ambientDrift);
  const camY = lerp(1.52, 1.92, pullBackT);
  const camZ = lerp(4.65, 6.95, pullBackT);

  const lookX = lerp(-0.32, 0.14, pullBackT);
  const lookY = lerp(1.22, 1.36, pullBackT);
  const lookZ = lerp(-0.20, 0.05, pullBackT);

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, lookZ);
  camera.updateProjectionMatrix();

  // MacBook Pro gentle studio presentation turn (fully framed, left eFlow logo & hinge visible)
  const mbX = lerp(-0.22, -0.76, pullBackT);
  const mbRotY = lerp(0.06, 0.20, pullBackT) + lerp(0, -0.025, ambientDrift);

  // iPhone 15 Pro Max starts completely off-frame, then glides up & settles into foreground right on BEATS.phoneEnter
  const phX = lerp(3.45, 1.56, phoneInT);
  const phY = lerp(-1.55, 1.16, phoneInT) + Math.sin(ambientDrift * Math.PI) * 0.025;
  const phZ = lerp(1.55, 0.92, phoneInT);
  const phRotY = lerp(-0.48, -0.20, phoneInT);
  const phRotX = lerp(0.12, -0.04, phoneInT);
  const phRotZ = lerp(-0.06, 0.01, phoneInT);

  return (
    <>
      {/* Infinite seamless studio cyclorama fog so floor blends invisibly into background */}
      <fog attach="fog" args={['#F2F3F0', 10, 24]} />

      {/* Architectural Daylight Studio Lighting */}
      <ambientLight intensity={0.85} color="#F7F8FC" />
      <directionalLight position={[4.5, 7.5, 5.5]} intensity={1.15} color="#FFFFFF" />
      <directionalLight position={[-5.0, 4.0, 3.0]} intensity={0.45} color="#E6F0FF" />
      <directionalLight position={[0, 3.5, -5.0]} intensity={0.55} color="#FFFBF4" />

      {/* Crisp Anodized Metal Reflections (zero specular glare on screens because screens use toneMapped=false BasicMaterial) */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.0} color="#FFFFFF" position={[0, 6, 3]} rotation={[Math.PI / 2.4, 0, 0]} scale={[12, 5, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#EBF3FF" position={[-6, 3, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 5, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#FFF8F0" position={[6, 2.5, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 5, 1]} />
      </Environment>

      {/* Infinite Architectural Daylight Studio Floor */}
      <mesh position={[0, -0.02, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#EEEFEC" roughness={0.94} metalness={0.0} />
      </mesh>

      {/* Grounded Deterministic Contact Shadows */}
      <mesh position={[mbX, -0.012, -0.08]} rotation={[-Math.PI / 2, 0, mbRotY]}>
        <planeGeometry args={[4.6, 3.4]} />
        <meshBasicMaterial map={shadowTex} transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <mesh position={[phX, -0.011, phZ]} rotation={[-Math.PI / 2, 0, phRotY]}>
        <planeGeometry args={[1.65, 1.35]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={lerp(0, 0.56, phoneInT)}
          depthWrite={false}
        />
      </mesh>

      {/* MacBook Pro (Desktop Main Table) */}
      <MacBookPro
        screenTexture={desktopTex}
        position={[mbX, 0, -0.1]}
        rotation={[0, mbRotY, 0]}
        lidOpenRad={lerp(1.74, 1.80, pullBackT)} // ~103 deg crisp readable angle
      />

      {/* iPhone 15 Pro Max (Native Mobile Main Table in Host Grotesk) */}
      <IPhonePro
        screenTexture={mobileTex}
        position={[phX, phY, phZ]}
        rotation={[phRotX, phRotY, phRotZ]}
      />
    </>
  );
};

export const StudioDevices3D: React.FC<{ frame: number }> = ({ frame }) => {
  const [textures, setTextures] = useState<{ desktop: THREE.Texture; mobile: THREE.Texture } | null>(null);
  const [handle] = useState(() => delayRender('Loading V3 3D device screen textures'));

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();

    const loadTex = (url: string) =>
      new Promise<THREE.Texture>((resolve, reject) => {
        loader.load(
          url,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 16;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.needsUpdate = true;
            resolve(tex);
          },
          undefined,
          reject,
        );
      });

    Promise.all([
      loadTex(staticFile('v3/ui/desktop-main-table.png')),
      loadTex(staticFile('v3/ui/mobile-main-table.png')),
    ])
      .then(([desktop, mobile]) => {
        if (!cancelled) {
          setTextures({ desktop, mobile });
          continueRender(handle);
        }
      })
      .catch((err) => {
        console.error('Failed to load V3 3D textures', err);
        continueRender(handle);
      });

    return () => {
      cancelled = true;
    };
  }, [handle]);

  if (!textures) {
    return null;
  }

  return (
    <ThreeCanvas
      width={V3_WIDTH}
      height={V3_HEIGHT}
      camera={{ fov: 30, near: 0.1, far: 100, position: [-0.18, 1.36, 3.45] }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      style={{ width: V3_WIDTH, height: V3_HEIGHT }}
    >
      <StudioStageContent frame={frame} desktopTex={textures.desktop} mobileTex={textures.mobile} />
    </ThreeCanvas>
  );
};
