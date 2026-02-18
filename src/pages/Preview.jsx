import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/Hero";
import AnalyzerSection from "../components/Analyzer";
import ImageAnalyzer from "../components/ImageAnalyzer";
import HowItWorksSection from "../components/HowItWorks";
import FeaturesSection from "../components/Features";
import { ContactSection } from "../components/Contact";
import ChatBox from "../components/ChatBox";
import ControlPanel from "../components/ControlPanel";

const Preview = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ChatBox />
      <ControlPanel />
      <ImageAnalyzer />

      <ContactSection />
      <Footer />
    </div>
  );
};

export default Preview;
