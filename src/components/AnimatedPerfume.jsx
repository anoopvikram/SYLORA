import { useRef, useEffect } from "react";
import { Perfume} from './models/Perfume_bottle'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);


export default function AnimatedPerfume({ isPaused }) {
  const groupRef = useRef();  
  const floatTween = useRef();
  const rotateTween = useRef();

  useEffect(() => {
  if (isPaused) {
    floatTween.current?.pause();
    rotateTween.current?.pause();
  } else {
    floatTween.current?.resume();
    rotateTween.current?.resume();
  }
}, [isPaused]);



  useGSAP(() => {

    // -------- START STATE --------
    gsap.set(groupRef.current.position, { y: -4 });
    gsap.set(groupRef.current.rotation, { y: -1 });
    gsap.set(groupRef.current.scale, { x: 0, y: 0, z: 0 });

    // -------- LOAD REVEAL --------
    const tl = gsap.timeline({ delay: 0.3 });

    tl.to(groupRef.current.scale, {
      x: 5.4,
      y: 5.4,
      z: 5.4,
      duration: 1.2,
      ease: "back.out(1.9)"
    });

    tl.to(groupRef.current.position, {
      y: -2.6,
      duration: 1.2,
      ease: "power3.out"
    }, 0);

    tl.to(groupRef.current.rotation, {
      y: 0,
      duration: 1.5,
      ease: "power3.out"
    }, 0);

    // -------- FLOATING LOOP --------
    floatTween.current = gsap.to(groupRef.current.position, {
      y: "-=0.3",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.5
    });


    // -------- ROTATION LOOP --------
    rotateTween.current = gsap.to(groupRef.current.rotation, {
      y: "+=6.283",
      duration: 10,
      repeat: -1,
      ease: "none",
      delay: 1.5
    });


  }, { scope: groupRef });

  return (
    <group ref={groupRef}>
      <Perfume/>
    </group>
  );
}
