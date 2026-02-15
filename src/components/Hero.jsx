import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { StudioLights } from "./StudioLights";
import AnimatedPerfume from "./AnimatedPerfume";
import { FaRegCirclePause, FaRegCirclePlay } from "react-icons/fa6";

const Hero = () => {
  const [isPaused, setIsPaused] = useState(false);

  const handlePauseToggle = () => setIsPaused((p) => !p);

  return (
    <section className="relative min-h-screen w-full text-white flex items-center px-10 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-10 w-full max-w-7xl mx-auto">
        <div className="flex flex-col justify-center">
          <div className="md:absolute mt-10 md:mt-0 md:-bottom-8 w-[80vw] md:w-full md:-space-y-5">          
            <h1 className="md:pl-2 text-5xl md:text-7xl text-center md:text-left font-imperial font-black 
               bg-gradient-to-b from-white via-stone-200 to-amber-400 
               bg-clip-text text-transparent">
              Sable
            </h1>

            <h1 className="font-boldonse text-[4rem] lg:text-[15rem] md:text-[10rem]
              bg-gradient-to-b from-white via-white to-[#e7cbac] 
              bg-clip-text text-transparent">
              ESSENCE
            </h1>

          </div>
        </div>

        <div className="flex items-center justify-center relative">
          <div className="translate-x-20 md:translate-x-0 w-[300px] h-[300px] md:w-[550px] md:h-[550px]  flex items-center justify-center">
            {/* key: frameloop="demand" + limited DPR */}
            <Canvas
              id="canvas"
              camera={{ position: [6, -1.5, 4], fov: 50, near: 0.1, far: 100 }}
              frameloop="demand"           // render only when invalidate() is called
              dpr={[1, 1.5]}               // limit pixel ratio
              gl={{ antialias: false }}    // reduce GPU load
            >
              <StudioLights />
              <AnimatedPerfume isPaused={isPaused} />
              <OrbitControls enableZoom={false} />
            </Canvas>
          </div>

          <div className="hidden md:block pl-10 right-0 top-1/2 -translate-y-1/2 text-right">
            <p className="text-gray-300 text-sm">Details</p>
            <h2 className="text-2xl font-light">$100.45</h2>
            <p className="text-gray-400 text-sm">30 ml</p>
          </div>

          <button
            onClick={handlePauseToggle}
            className="absolute bottom-5 right-0 md:right-15 bg-white text-black p-2 rounded-full z-50"
          >
            {isPaused ? <FaRegCirclePlay /> : <FaRegCirclePause />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
