'use client';

import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';
import { CabinetModel } from './CabinetModel';

export type CabinetViewportHandle = {
  captureScreenshot: () => string | null;
};

export const CabinetViewport = forwardRef<CabinetViewportHandle, { config: CabinetConfigInput }>(
  function CabinetViewport(props, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const scale = 0.001;

    useImperativeHandle(ref, () => ({
      captureScreenshot() {
        if (!canvasRef.current) {
          return null;
        }
        return canvasRef.current.toDataURL('image/png');
      },
    }));

    return (
      <Canvas
        ref={canvasRef}
        camera={{ position: [2, 1.5, 2], fov: 50 }}
        shadows
        gl={{ preserveDrawingBuffer: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} castShadow />
        <CabinetModel config={props.config} scale={scale} />
        <ContactShadows position={[0, -0.01, 0]} opacity={0.4} blur={2} />
        <Environment preset="studio" />
        <OrbitControls
          makeDefault
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          minDistance={1}
          maxDistance={5}
        />
        <gridHelper args={[4, 20, '#e5e7eb', '#e5e7eb']} />
      </Canvas>
    );
  },
);
