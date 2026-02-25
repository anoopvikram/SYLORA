import React from 'react'
import { useGLTF } from '@react-three/drei'
import gsap from 'gsap';
import { useRef } from 'react';

export function Perfume(props) {
  const { nodes, materials } = useGLTF('/models/perfume_bottle.glb');

  const capRef = useRef();
  const bottleRef = useRef();
  const labelRef = useRef();
  const sprayRef = useRef();
  const tubeRef = useRef();

  const handleHover = () => {
    gsap.killTweensOf(capRef.current);

    const tl = gsap.timeline();

    tl.to(capRef.current.position, {
      y: 0.2,
      duration: 1.2,
      ease: "power3.out"
    }, 0);

    tl.to(capRef.current.position, {
      y: 0,
      duration: 1,
      ease: "power3.out"
    }, 2);
  };

  const handleDoubleClick = () => {
  gsap.killTweensOf([
    bottleRef.current.position,
    labelRef.current.position,
    sprayRef.current.position,
    tubeRef.current.position,
    capRef.current.position
  ]);

  const tl = gsap.timeline();

  tl.to(labelRef.current.position, { z: 0.2, duration: 1 }, 0);

  // Wait 2 sec
  tl.to({}, { duration: 2 });

  // Reset positions
  tl.to(labelRef.current.position, { x: 0, y: 0, z: 0, duration: 1 }, "<");

};


  return (
    <group {...props} dispose={null} onDoubleClick={handleDoubleClick}>
      <mesh ref={bottleRef} geometry={nodes.BOTTLE.geometry} material={materials['PERFUME BOTTLE MATERIAL.002']} />
      <mesh ref={labelRef} geometry={nodes.PERFUME_LABLE.geometry} material={materials['PERFUME LABLE.003']} />
      <mesh ref={sprayRef} geometry={nodes.SPRAY.geometry} material={materials['METAL MATERIAL']} />
      <mesh
        ref={tubeRef}
        geometry={nodes.TUBE.geometry}
      >
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.25}
          roughness={0}
          metalness={0}
          transmission={0}   // IMPORTANT
          depthWrite={false}
        />
      </mesh>
      <mesh ref={capRef} onPointerEnter={handleHover} geometry={nodes.CAP.geometry} material={materials['PERFUME CAP MATERIAL']} />
    </group>
  )
}

useGLTF.preload('/models/perfume_bottle.glb')
