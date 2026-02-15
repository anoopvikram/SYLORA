import React from 'react'
import { useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import About from './components/About'
import { Ingredients } from './components/Ingredients'
import LandingPage from './components/LandingPage'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function App() {

useEffect(() => {
  const lenis = new Lenis({
    smoothWheel: true,
    duration: 1.2,
  });

  // 🔥 Sync ScrollTrigger with Lenis
  lenis.on("scroll", ScrollTrigger.update);

  // Use GSAP ticker instead of requestAnimationFrame
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return () => {
    lenis.destroy();
    gsap.ticker.remove(lenis.raf);
  };
}, []);


  return (
    <div className="relative overflow-hidden">
      <CustomCursor />
      <Navbar />
      <LandingPage/>
      <About/>
      <Ingredients/>
    </div>
  )
}
