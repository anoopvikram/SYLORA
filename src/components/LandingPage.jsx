import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Hero from "./Hero";

const LandingPage = () => {
  const villageRef = useRef();
  const statueRef = useRef();

useEffect(() => {

  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  if (isTouchDevice) return;

  const villageX = gsap.quickTo(villageRef.current, "x", {
    duration: 1,
    ease: "power3.out",
  });

  const villageY = gsap.quickTo(villageRef.current, "y", {
    duration: 1,
    ease: "power3.out",
  });

  const statueX = gsap.quickTo(statueRef.current, "x", {
    duration: 1,
    ease: "power3.out",
  });

  const statueY = gsap.quickTo(statueRef.current, "y", {
    duration: 1,
    ease: "power3.out",
  });

  const handleMove = (e) => {
    const xPercent = e.clientX / window.innerWidth - 0.5;
    const yPercent = e.clientY / window.innerHeight - 0.5;

    villageX(xPercent * 80);
    villageY(yPercent * 80);

    statueX(xPercent * 30);
    statueY(yPercent * 30);
  };

  window.addEventListener("pointermove", handleMove);
  return () => window.removeEventListener("pointermove", handleMove);
}, []);


  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">

      {/* Background Village */}
      <img
        ref={villageRef}
        src="/village.png"
        alt="village"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover md:scale-110 -z-20 will-change-transform"
      />

      {/* Dark overlay (optional for readability) */}
      
      <div className="absolute inset-0 bg-black/20 -z-10" />

      {/* Statue Foreground */}
      <img
        ref={statueRef}
        src="/statue.png"
        alt="statue"
        loading="lazy"
        className="absolute -bottom-3 -left-3 h-[60vh] sm:h-[90vh] object-cover md:object-contain z-50 will-change-transform"
      />

      {/* Content */}
      <Hero />

    </div>
  );
};

export default LandingPage;
