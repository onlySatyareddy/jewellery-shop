import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'

// Local studio lighting setup - no external files needed
function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#C9A84C" />
      <spotLight position={[0, 10, 0]} angle={0.5} penumbra={0.5} intensity={1} />
    </>
  )
}

export default function ProductJewel({ 
  metalColor = '#C9A84C', 
  gemColor = '#F0F0FF',
}) {
  const groupRef = useRef()
  const gemRef = useRef()

  useFrame((state) => {
    if (gemRef.current) {
      gemRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  // Convert hex to Three.js color
  const metalMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(metalColor),
      metalness: 0.95,
      roughness: 0.15,
      envMapIntensity: 1,
    })
  }, [metalColor])

  const gemMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(gemColor),
      metalness: 0,
      roughness: 0,
      transmission: 0.6,
      thickness: 1,
      ior: 2.4,
      clearcoat: 1,
      clearcoatRoughness: 0,
    })
  }, [gemColor])

  return (
    <>
      <StudioLights />
      
      <group ref={groupRef} position={[0, -0.5, 0]}>
        <Float
          speed={1}
          rotationIntensity={0.1}
          floatIntensity={0.3}
        >
          {/* Ring Band */}
          <mesh rotation={[Math.PI / 2, 0, 0]} material={metalMaterial}>
            <torusGeometry args={[1.2, 0.12, 24, 80]} />
          </mesh>

          {/* Ring Shoulders (thicker at top) */}
          <mesh 
            position={[0, 1.2, 0]} 
            rotation={[0, 0, 0]}
            material={metalMaterial}
          >
            <cylinderGeometry args={[0.3, 0.4, 0.4, 32]} />
          </mesh>

          {/* Center Setting */}
          <mesh position={[0, 1.6, 0]} material={metalMaterial}>
            <cylinderGeometry args={[0.25, 0.3, 0.2, 16]} />
          </mesh>

          {/* Main Gemstone */}
          <mesh 
            ref={gemRef} 
            position={[0, 2, 0]} 
            material={gemMaterial}
          >
            <octahedronGeometry args={[0.5, 1]} />
          </mesh>

          {/* Prongs (6 prongs for secure setting) */}
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 6) * Math.PI * 2
            const radius = 0.35
            return (
              <mesh
                key={i}
                position={[
                  Math.cos(angle) * radius,
                  1.8,
                  Math.sin(angle) * radius,
                ]}
                rotation={[0, 0, angle + Math.PI / 2]}
                material={metalMaterial}
              >
                <cylinderGeometry args={[0.025, 0.02, 0.5, 8]} />
              </mesh>
            )
          })}

          {/* Accent stones on shoulders */}
          {Array.from({ length: 4 }).map((_, i) => {
            const side = i < 2 ? -1 : 1
            const idx = i % 2
            const xOffset = side * (0.6 + idx * 0.35)
            const yOffset = 1.3 + idx * 0.05
            return (
              <mesh
                key={`accent-${i}`}
                position={[xOffset, yOffset, 0]}
                material={gemMaterial}
              >
                <sphereGeometry args={[0.08, 16, 16]} />
              </mesh>
            )
          })}
        </Float>

        {/* Contact Shadows */}
        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.4}
          scale={5}
          blur={2}
          far={4}
          resolution={256}
          color="#C9A84C"
        />
      </group>
    </>
  )
}
