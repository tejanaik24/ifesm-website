'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei/core/PerspectiveCamera';
import { useEffect, useMemo, useRef } from 'react';
import { CatmullRomCurve3, Group, MathUtils, Vector3 } from 'three';

function Extinguisher({ stage, visible }: { stage: HTMLElement; visible: boolean }) {
  const model = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0, scroll: 0 });
  const invalidate = useThree((state) => state.invalidate);
  const hose = useMemo(() => new CatmullRomCurve3([
    new Vector3(-.09, 1.04, -.08),
    new Vector3(-.75, 1.12, -.04),
    new Vector3(-.88, .69, .07),
    new Vector3(-.81, -.12, .18),
    new Vector3(-.72, -.49, .3),
  ]), []);

  useEffect(() => {
    if (!visible) return;
    const scroll = () => {
      const top = stage.getBoundingClientRect().top;
      target.current.scroll = MathUtils.clamp(-top / stage.clientHeight, -.45, 1);
      invalidate();
    };
    const point = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect();
      target.current.x = (event.clientX - bounds.left) / bounds.width - .5;
      target.current.y = (event.clientY - bounds.top) / bounds.height - .5;
      invalidate();
    };
    const reset = () => {
      target.current.x = 0;
      target.current.y = 0;
      invalidate();
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    stage.addEventListener('pointermove', point, { passive: true });
    stage.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('scroll', scroll);
      stage.removeEventListener('pointermove', point);
      stage.removeEventListener('pointerleave', reset);
    };
  }, [invalidate, stage, visible]);

  useFrame((_, delta) => {
    const group = model.current;
    if (!group) return;
    const { x, y, scroll } = target.current;
    const pitch = -.12 + y * .34;
    const yaw = -.33 + x * 1.25 + scroll * 1.28;
    const step = Math.min(delta, .05);
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 9, step);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 9, step);
    if (Math.abs(group.rotation.x - pitch) + Math.abs(group.rotation.y - yaw) > .002) invalidate();
  });

  return (
    <group ref={model} rotation={[-.12, -.33, -.17]} position={[.08, .02, 0]}>
      <mesh>
        <cylinderGeometry args={[.49, .49, 1.46, 32]} />
        <meshStandardMaterial color="#c81b22" roughness={.32} metalness={.25} />
      </mesh>
      <mesh position={[0, .73, 0]} scale={[1, .55, 1]}>
        <sphereGeometry args={[.49, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c81b22" roughness={.32} metalness={.25} />
      </mesh>
      <mesh position={[0, -.75, 0]}>
        <cylinderGeometry args={[.495, .44, .16, 32]} />
        <meshStandardMaterial color="#541716" roughness={.5} />
      </mesh>
      <mesh position={[0, .98, 0]}>
        <cylinderGeometry args={[.134, .17, .16, 16]} />
        <meshStandardMaterial color="#7a5b34" metalness={.55} roughness={.34} />
      </mesh>
      <mesh position={[.13, 1.1, 0]}>
        <boxGeometry args={[.56, .07, .18]} />
        <meshStandardMaterial color="#282423" metalness={.3} />
      </mesh>
      <mesh position={[.15, 1.22, 0]} rotation-z={.25}>
        <boxGeometry args={[.58, .07, .18]} />
        <meshStandardMaterial color="#e73832" metalness={.3} />
      </mesh>
      <mesh position={[0, 1.02, .15]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[.115, .115, .075, 20]} />
        <meshStandardMaterial color="#2e2a26" />
      </mesh>
      <mesh position={[0, 1.02, .19]}>
        <circleGeometry args={[.086, 20]} />
        <meshBasicMaterial color="#ebdfc4" />
      </mesh>
      <mesh position={[.01, 1.03, .192]} rotation-z={-.6}>
        <planeGeometry args={[.014, .075]} />
        <meshBasicMaterial color="#a01a19" />
      </mesh>
      <mesh>
        <tubeGeometry args={[hose, 24, .052, 8, false]} />
        <meshStandardMaterial color="#302825" roughness={.74} />
      </mesh>
      <mesh position={[-.685, -.565, .32]} rotation-z={.4}>
        <cylinderGeometry args={[.047, .1, .19, 12]} />
        <meshStandardMaterial color="#302825" />
      </mesh>
      <mesh rotation-y={Math.PI} position={[0, -.14, 0]}>
        <cylinderGeometry args={[.492, .492, .53, 32, 1, true, Math.PI - .58, 1.16]} />
        <meshStandardMaterial color="#f4e7c9" roughness={.7} />
      </mesh>
      {[-.06, -.15, -.24].map((y) => (
        <mesh key={y} position={[0, y, .493]}>
          <planeGeometry args={[.23, .017]} />
          <meshBasicMaterial color="#7a5044" />
        </mesh>
      ))}
    </group>
  );
}

export default function ExtinguisherScene({ stage, visible }: { stage: HTMLElement; visible: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={visible ? 'demand' : 'never'}
      eventSource={stage}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        stage.dataset.sceneReady = '';
        gl.domElement.addEventListener('webglcontextlost', () => {
          delete stage.dataset.sceneReady;
        });
        gl.domElement.addEventListener('webglcontextrestored', () => {
          stage.dataset.sceneReady = '';
        });
      }}
    >
      <PerspectiveCamera makeDefault position={[0, .27, 4.8]} fov={39} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[-3, 5, 5]} color="#fff1d8" intensity={3} />
      <directionalLight position={[4, 2, -4]} intensity={2.1} />
      <Extinguisher stage={stage} visible={visible} />
    </Canvas>
  );
}
