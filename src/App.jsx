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
  const wrapper = document.querySelector(".horizontal-wrapper");
  if (!wrapper) return;

  const horizontalTween = gsap.to(wrapper, {
    x: () => -(wrapper.scrollWidth - window.innerWidth),
    ease: "none",
    scrollTrigger: {
      id: "horizontalScroll",              // keep an id for debugging
      trigger: ".horizontal-section",
      start: "top top",
      end: "+=900",
      pin: true,
      scrub: 1.2,
    }
  });

  // make the tween accessible to child ScrollTriggers (About)
  window.__horizontalTween = horizontalTween;

  // ensure layout measurements are correct after images/fonts load
  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);

  // initial refresh
  ScrollTrigger.refresh();

  return () => {
    horizontalTween.kill();
    delete window.__horizontalTween;
    window.removeEventListener("load", onLoad);
    // optionally kill any scrollTriggers created later
    // ScrollTrigger.getAll().forEach(t => t.kill());
  };
}, []);


useEffect(() => {
  const lenis = new Lenis({
    smoothWheel: true,
    duration: 1.2,
  });

  const update = (time) => {
    lenis.raf(time * 1000);
  };

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(update);
  gsap.ticker.lagSmoothing(0);

  return () => {
    lenis.destroy();
    gsap.ticker.remove(update);
  };
}, []);



  return (
    <div className="relative overflow-hidden">
      <CustomCursor />
      <Navbar />
      <LandingPage />

      <div className="horizontal-section relative h-screen overflow-hidden">
        <div className="horizontal-wrapper flex h-full">
          <About />
          <Ingredients />
        </div>
      </div>

      <footer className="h-screen bg-black text-white flex items-center justify-center">
        Footer
      </footer>

    </div>
  )
}
