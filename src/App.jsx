import { useState } from 'react'
import './App.css'
import './index.css'
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Services from "./components/Services";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Stat from "./components/Stat";
import FAQ from "./components/FAQ";
import Button from "./components/Button";
import Newsletter from "./components/Newsletter";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        {/* Additional page content / sections go here */}
        <Stat />
        <Services />
        <Features />
        <Testimonials />
        <Pricing />
        <Newsletter />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Button />
    </div>
  );
}
