import React from "react";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

const Navbar = () => {
  const navLinks = ["About", "Ingredients", "Product", "Contact"];
  const logoRef = useRef();

useGSAP(() => {
  const tl = gsap.timeline({
    repeat: -1,        // infinite loop
    repeatDelay: 3    // wait 3 sec before repeating
  });

  tl.to(logoRef.current, {
    rotate: 360,        // rotate right
    duration: 1,
    ease: "power2.out"
  });

  tl.to(logoRef.current, {
    rotate: 0,         // rotate back
    duration: 0.8,
    ease: "power2.out"
  },"+=1");

});

  


  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-10 py-6 flex items-center justify-between text-white">
      
      {/* Logo */}
      <div className="flex flex-row gap-2 items-center">
        <img ref={logoRef} src="./logo.webp" alt="logo" loading="lazy" className="w-8"/>
        <h1 className="text-lg tracking-widest font-light">
          SYLORA
        </h1>
      </div>
      

      {/* Nav Links */}
      <ul className="hidden md:flex gap-10 text-sm tracking-wider">
        {navLinks.map((link, index) => (
          <li
            key={index}
            className="cursor-pointer hover:text-pink-300 transition"
          >
            {link.toUpperCase()}
          </li>
        ))}
      </ul>

      {/* Menu Icon */}
      <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition">
        ☰
      </div>

    </nav>
  );
};

export default Navbar;
