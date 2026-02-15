import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Hero from "./Hero";

const LandingPage = () => {
  const villageRef = useRef();
  const statueRef = useRef();

  useEffect(() => {
    const handleMove = (e) => {
      const xPercent = e.clientX / window.innerWidth - 0.5;
      const yPercent = e.clientY / window.innerHeight - 0.5;

      // Strong parallax (background)
      gsap.to(villageRef.current, {
        x: xPercent * 80,
        y: yPercent * 80,
        duration: 1.2,
        ease: "power3.out",
      });

      // Subtle parallax (statue foreground)
      gsap.to(statueRef.current, {
        x: xPercent * 30,
        y: yPercent * 30,
        duration: 1.2,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">

      {/* Background Village */}
      <img
        ref={villageRef}
        src="/village.png"
        alt="village"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover scale-110 -z-20"
      />

      {/* Dark overlay (optional for readability) */}
      
      <div className="absolute inset-0 bg-black/20 -z-10" />

      {/* Statue Foreground */}
      <img
        ref={statueRef}
        src="/statue.png"
        alt="statue"
        loading="lazy"
        className="absolute -bottom-3 -left-3 h-[90vh] object-contain z-50"
      />

      {/* Content */}
      <Hero />

    </div>
  );
};

export default LandingPage;
