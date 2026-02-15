import React, { useEffect, useRef, useState} from "react";
import gsap from "gsap";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { StudioLights } from "./StudioLights";
import AnimatedPerfume from "./AnimatedPerfume";
import { FaRegCirclePause, FaRegCirclePlay  } from "react-icons/fa6";

const Hero = () => {
  const bgRef = useRef();
  const [isPaused, setIsPaused] = useState(false);

  const handlePauseToggle = () => {
    setIsPaused(prev => !prev);
  };

  return (
    <section className="relative min-h-screen w-full text-white flex items-center px-10 overflow-hidden">
      
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 scale-120 bg-center bg-cover blur-sm"
      />

      <div className="grid md:grid-cols-2 gap-10 w-full max-w-7xl mx-auto">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <div className="absolute -bottom-8 -space-y-5">          
            <h1 className="pl-2 text-7xl font-imperial font-black 
               bg-gradient-to-b from-white via-stone-200 to-amber-400 
               bg-clip-text text-transparent">
              Sable
            </h1>

            <h1 className="font-boldonse lg:text-[15rem] text-[10rem]
              bg-gradient-to-b from-white via-white to-[#e7cbac] 
              bg-clip-text text-transparent">
              ESSENCE
            </h1>

          </div>
        </div>

        {/* RIGHT CONTENT (3D MODEL PLACEHOLDER) */}
        <div className="flex items-center justify-center relative">

          <div className="w-[550px] h-[550px] flex items-center justify-center">
            <Canvas id="canvas" camera={{position: [6, -1.5, 4], fov: 50, near: 0.1, far: 100}}>
                <StudioLights/>
               <AnimatedPerfume isPaused={isPaused} />
               <OrbitControls enableZoom={false}/>
            </Canvas>
          </div>

          {/* Price Info */}
          <div className="pl-10 right-0 top-1/2 -translate-y-1/2 text-right">
            <p className="text-gray-300 text-sm">Details</p>
            <h2 className="text-2xl font-light">$100.45</h2>
            <p className="text-gray-400 text-sm">30 ml</p>
          </div>
          <button
            onClick={handlePauseToggle}
            className="absolute bottom-5 right-15 bg-white text-black p-2 rounded-full"
          >
            {isPaused ? <FaRegCirclePlay /> : <FaRegCirclePause />}
          </button>


        </div>

      </div>

    </section>
  );
};

export default Hero;
