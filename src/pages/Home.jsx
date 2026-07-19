import React from "react";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import ServicesGrid from "../components/ServicesGrid.jsx";
import Stats from "../components/Stats.jsx";
import Features from "../components/Features.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Testimonials from "../components/Testimonials.jsx";
import FAQ from "../components/FAQ.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesGrid />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
