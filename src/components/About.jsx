import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
  const sectionRef = useRef();
  const productRef = useRef();
  const textRef = useRef();
  

useGSAP(() => {

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top top",
      end: "+=700",
      pin: true,
      scrub: 1.2,
    }
  });

  // 1️⃣ Start inverted & hidden above
  tl.fromTo(productRef.current,
    {
      y: -800,
      rotate: 180,
    
    },
    {
      y: -350,        // comes into view
      opacity: 1,
      duration: 1,
      ease: "none"
    }
  )

  // 2️⃣ Drops down (still inverted)
  .to(productRef.current, {
    y: 80,
    duration: 1,
    ease: "none"
  })

  // 3️⃣ Starts rotating while settling
  .to(productRef.current, {
    rotate: 0,
    y: 20,
    duration: 1,
    ease: "none"
  })

  // 4️⃣ Final position
  .to(productRef.current, {
    y: 0,
    duration: 0.5,
    ease: "none"
  });
}, []);


  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center px-10 py-20 -z-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #f3e9df, #e8d8c7, #d9c2a9)",
      }}
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT → PRODUCT */}
        <div className="flex justify-center">
          <img
            ref={productRef}
            src="/product.webp"
            alt="product"
            loading="lazy"
            className="w-[320px] md:w-[420px] object-contain -z-30"
          />
        </div>

        {/* RIGHT → TEXT */}
        <div ref={textRef}>
          <h2 className="text-5xl font-semibold text-[#3b2b20] mb-6">
            <span className="font-black font-imperial text-8xl">S</span>able Essence
          </h2>

          <p className="text-lg text-[#5a4637] leading-relaxed">
            Crafted for those who appreciate refined
            elegance and timeless fragrance artistry. Inspired by natural floral
            harmony, this perfume delivers a warm and luxurious scent that
            evolves beautifully throughout the day.
          </p>

          <p className="mt-4 text-lg text-[#5a4637] leading-relaxed">
            Designed with precision and artistic craftsmanship, every detail
            reflects sophistication. The fragrance blends delicate floral notes
            with soft woody undertones to create a signature scent experience.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
