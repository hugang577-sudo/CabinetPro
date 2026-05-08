'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import type { CabinetConfigInput } from '@/validations/CabinetConfigValidation';

const materialColorMap: Record<string, string> = {
  solid_oak: '#8B6914',
  solid_walnut: '#5C4033',
  solid_cherry: '#7B3F00',
  solid_maple: '#C19A6B',
  plywood_birch: '#D4B896',
  plywood_oak: '#A0804A',
  mdf: '#B8A88A',
};

function getFinishRoughness(finish: string): number {
  switch (finish) {
    case 'gloss': {
      return 0.1;
    }
    case 'satin': {
      return 0.3;
    }
    case 'matte': {
      return 0.7;
    }
    case 'natural_oil': {
      return 0.5;
    }
    default: {
      return 0.7;
    }
  }
}

export function CabinetModel(props: { config: CabinetConfigInput; scale: number }) {
  const { config, scale } = props;
  const w = config.width * scale;
  const h = config.height * scale;
  const d = config.depth * scale;
  const t = config.panelThickness * scale;

  const color = config.colorHex || (materialColorMap[config.material] ?? '#8B4513');
  const roughness = getFinishRoughness(config.finishType);

  const woodMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 }),
    [color, roughness],
  );

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.3,
        roughness: 0.05,
        metalness: 0,
        transmission: 0.9,
      }),
    [],
  );

  const shelves = useMemo(
    () =>
      config.shelves.map((pos, i) => ({
        key: i,
        y: pos * h - h / 2,
      })),
    [config.shelves, h],
  );

  const doors = useMemo(() => {
    if (config.doorStyle === 'open_shelf' || config.doorCount === 0) {
      return [];
    }
    const doorWidth = (w - t * 2) / config.doorCount;
    return Array.from({ length: config.doorCount }, (_, i) => ({
      key: i,
      x: -w / 2 + t + doorWidth / 2 + i * doorWidth,
    }));
  }, [config.doorStyle, config.doorCount, w, t]);

  const isGlassDoor = config.doorStyle === 'glass_door' || config.doorStyle === 'half_glass';

  return (
    <group position={[0, h / 2, 0]}>
      {/* Back panel */}
      <mesh position={[0, 0, -d / 2 + t / 2]} material={woodMaterial} castShadow receiveShadow>
        <boxGeometry args={[w, h, t]} />
      </mesh>

      {/* Left panel */}
      <mesh position={[-w / 2 + t / 2, 0, 0]} material={woodMaterial} castShadow receiveShadow>
        <boxGeometry args={[t, h, d]} />
      </mesh>

      {/* Right panel */}
      <mesh position={[w / 2 - t / 2, 0, 0]} material={woodMaterial} castShadow receiveShadow>
        <boxGeometry args={[t, h, d]} />
      </mesh>

      {/* Top panel */}
      <mesh position={[0, h / 2 - t / 2, 0]} material={woodMaterial} castShadow receiveShadow>
        <boxGeometry args={[w, t, d]} />
      </mesh>

      {/* Bottom panel */}
      <mesh position={[0, -h / 2 + t / 2, 0]} material={woodMaterial} castShadow receiveShadow>
        <boxGeometry args={[w, t, d]} />
      </mesh>

      {/* Shelves */}
      {shelves.map((shelf) => (
        <mesh
          key={shelf.key}
          position={[0, shelf.y, 0]}
          material={woodMaterial}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[w - t * 2, t, d - t]} />
        </mesh>
      ))}

      {/* Doors */}
      {doors.map((door) => {
        const doorWidth = (w - t * 2) / config.doorCount;
        const doorHeight = h - t * 2;
        return (
          <mesh
            key={door.key}
            position={[door.x, 0, d / 2 - t / 2]}
            material={isGlassDoor ? glassMaterial : woodMaterial}
            castShadow={!isGlassDoor}
            receiveShadow
          >
            <boxGeometry args={[doorWidth - 0.004, doorHeight, t * 0.5]} />
          </mesh>
        );
      })}

      {/* Door frames for glass doors */}
      {isGlassDoor &&
        doors.map((door) => {
          const doorWidth = (w - t * 2) / config.doorCount;
          const doorHeight = h - t * 2;
          const frameThickness = t * 0.8;
          return (
            <group key={`frame-${door.key}`} position={[door.x, 0, d / 2 - t / 2]}>
              {/* Top frame */}
              <mesh position={[0, doorHeight / 2 - frameThickness / 2, 0]} material={woodMaterial}>
                <boxGeometry args={[doorWidth - 0.004, frameThickness, t * 0.6]} />
              </mesh>
              {/* Bottom frame */}
              <mesh position={[0, -doorHeight / 2 + frameThickness / 2, 0]} material={woodMaterial}>
                <boxGeometry args={[doorWidth - 0.004, frameThickness, t * 0.6]} />
              </mesh>
              {/* Left frame */}
              <mesh position={[-doorWidth / 2 + frameThickness / 2, 0, 0]} material={woodMaterial}>
                <boxGeometry args={[frameThickness, doorHeight, t * 0.6]} />
              </mesh>
              {/* Right frame */}
              <mesh position={[doorWidth / 2 - frameThickness / 2, 0, 0]} material={woodMaterial}>
                <boxGeometry args={[frameThickness, doorHeight, t * 0.6]} />
              </mesh>
            </group>
          );
        })}
    </group>
  );
}
