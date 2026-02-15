import { Environment, Lightformer } from '@react-three/drei'
import React from 'react'

export const StudioLights = () => {
  return (
    <group name="lights">
      <ambientLight intensity={0.25} />       {/* steady fill */}
      <hemisphereLight intensity={0.12} />    {/* subtle sky/ground fill */}

      <Environment resolution={256} background={false}>
        <group>
          <Lightformer form="rect" intensity={3} position={[-10, 5, -5]} scale={10} />
          <Lightformer form="rect" intensity={3} position={[-10, 5, 15]} scale={10} />
          <Lightformer form="rect" intensity={3} position={[10, 5, 15]} scale={10} />
          <Lightformer form="rect" intensity={3} position={[10, -5, 15]} scale={10} />
        </group>
      </Environment>
    </group>
  )
}
