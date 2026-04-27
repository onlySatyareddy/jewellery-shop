import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

export default function FloatingRing({ index = 0 }) {
  const ringRef = useRef()
  const gemRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (gemRef.current) {
      gemRef.current.rotation.y = time * 0.3
      gemRef.current.position.y = Math.sin(time + index) * 0.1
    }
  })

  const ringColors = ['#C9A84C', '#E8A090', '#D4D4D4', '#E8E8EC']
  const ringColor = ringColors[index % ringColors.length]

  return (
    <Float
      speed={2}
      rotationIntensity={0.3}
      floatIntensity={0.4}
    >
      <group ref={ringRef}>
        {/* Ring Band */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.08, 16, 64]} />
          <meshStandardMaterial
            color={ringColor}
            metalness={0.95}
            roughness={0.15}
            envMapIntensity={1}
          />
        </mesh>

        {/* Center Setting */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.2, 0.25, 0.15, 16]} />
          <meshStandardMaterial
            color={ringColor}
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>

        {/* Gemstone */}
        <mesh ref={gemRef} position={[0, 1.2, 0]}>
          <octahedronGeometry args={[0.35, 1]} />
          <meshPhysicalMaterial
            color="#F0F0FF"
            metalness={0}
            roughness={0}
            transmission={0.6}
            thickness={0.5}
            ior={2.4}
            clearcoat={1}
          />
        </mesh>

        {/* Prongs */}
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = (i / 4) * Math.PI * 2 + Math.PI / 4
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * 0.25,
                1.1,
                Math.sin(angle) * 0.25,
              ]}
            >
              <cylinderGeometry args={[0.02, 0.015, 0.3, 8]} />
              <meshStandardMaterial
                color={ringColor}
                metalness={1}
                roughness={0.1}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}
