import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Build Your Dream Website</h1>
        <p>We craft stunning websites that drive results and impress your audience.</p>
        <a href="#services" className="btn">Get Started</a>
      </div>
    </section>
  );
}

export default Hero;
