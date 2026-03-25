import React, { useRef } from "react";
import "./Hero_Services_Sports.css";
import { GoArrowDown } from "react-icons/go";
import bgImage from "../../../assets/images2/sports-1.jpg";

const Hero_Services = () => {
  const heroRef = useRef(null);

  const scrollDown = () => {
    const nextSection = heroRef.current?.nextElementSibling;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      // fallback
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section
      className="hero relative"
      ref={heroRef}
      style={{
        backgroundImage: `url(${bgImage})`, // ✅ FIXED
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-inner">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-semibold text-white uppercase">
      Sports & Wellness ERP
          </h1>

          <div className="max-w-3xl mt-4">
            <p className="text-base text-white leading-relaxed tracking-wide">
            Modern fitness centers demand more than just equipment—they demand data. MUN-C Sports & Wellness ERP centralizes member management, workout tracking, and facility scheduling into one powerful platform. From AI-driven nutrition plans to biometric access control, empower your fitness business to deliver professional results while automating your operations from a single dashboard.
            </p>
          </div>

          <div className="mt-7 flex justify-center">
            <button className="btnn-outline">
              Get a Quote
            </button>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-5xl cursor-pointer animate-bounce"
        onClick={scrollDown}
      >
        <GoArrowDown />
      </div>
    </section>
  );
};

export default Hero_Services;
