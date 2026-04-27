import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

export default function HeroJewel() {
  const meshRef = useRef()
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
    if (meshRef.current) {
      meshRef.current.distort = 0.2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <Float
        speed={1.5}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        {/* Main Gem */}
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#C9A84C"
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={1}
            distort={0.2}
            speed={1}
          />
        </mesh>

        {/* Inner Glow Core */}
        <mesh position={[0, 0, 0]} scale={0.6}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#E8D5A8"
            emissive="#C9A84C"
            emissiveIntensity={0.2}
            metalness={1}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting Particles */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2
          const radius = 2
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(angle * 0.5) * 0.5,
                Math.sin(angle) * radius,
              ]}
            >
              <octahedronGeometry args={[0.15, 0]} />
              <meshStandardMaterial
                color="#C9A84C"
                metalness={1}
                roughness={0.1}
                emissive="#C9A84C"
                emissiveIntensity={0.1}
              />
            </mesh>
          )
        })}

        {/* Ring Structure */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
          <torusGeometry args={[1.5, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#C9A84C"
            metalness={1}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Ambient Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={`particle-${i}`}
          position={[
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#C9A84C" opacity={0.6} transparent />
        </mesh>
      ))}
    </group>
  )
}
