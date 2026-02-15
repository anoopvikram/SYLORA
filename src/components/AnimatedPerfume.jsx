import { useRef, useEffect } from "react";
import { Perfume } from "./models/Perfume_bottle";
import gsap from "gsap";
import { useThree } from "@react-three/fiber";

export default function AnimatedPerfume({ isPaused = false }) {
  const groupRef = useRef();
  const floatTween = useRef();
  const rotateTween = useRef();
  const gsapCtx = useRef();
  const { invalidate } = useThree(); // used to request re-renders on GSAP ticks

  useEffect(() => {
    // create a gsap context so we can cleanly revert on unmount
    gsapCtx.current = gsap.context(() => {
      // start state
      gsap.set(groupRef.current.position, { y: -4 });
      gsap.set(groupRef.current.rotation, { y: -1 });
      gsap.set(groupRef.current.scale, { x: 0, y: 0, z: 0 });

      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(groupRef.current.scale, {
        x: 5.4, y: 5.4, z: 5.4, duration: 1.2, ease: "back.out(1.9)",
      });
      tl.to(groupRef.current.position, { y: -2.6, duration: 1.2, ease: "power3.out" }, 0);
      tl.to(groupRef.current.rotation, { y: 0, duration: 1.5, ease: "power3.out" }, 0);

      // looping tweens (create once)
      floatTween.current = gsap.to(groupRef.current.position, {
        y: "-=0.3", duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5
      });

      rotateTween.current = gsap.to(groupRef.current.rotation, {
        y: "+=6.283", duration: 10, repeat: -1, ease: "none", delay: 1.5
      });
    }, groupRef);

    // Attach GSAP ticker -> invalidate() while animations run so Canvas re-renders only on ticks
    const tickFn = () => invalidate();

    // start/stop ticker depending on isPaused
    if (!isPaused) {
      gsap.ticker.add(tickFn);
    }

    return () => {
      // cleanup
      gsap.ticker.remove(tickFn);
      gsapCtx.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once (animation setup)

  // Pause/resume handling (do not recreate tweens)
  useEffect(() => {
    if (isPaused) {
      floatTween.current?.pause();
      rotateTween.current?.pause();
      gsap.ticker.remove(invalidate);
    } else {
      floatTween.current?.resume();
      rotateTween.current?.resume();
      gsap.ticker.add(invalidate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  return (
    <group ref={groupRef} dispose={null}>
      <Perfume />
    </group>
  );
}
