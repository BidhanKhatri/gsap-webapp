import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./sections/HeroSection";
import MessageSection from "./sections/MessageSection";
import FlavorSection from "./sections/FlavorSection";
import NutritionSection from "./sections/NutritionSection";

const App = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <MessageSection />
      <FlavorSection />
      <NutritionSection />
      <div className="h-screen border-t-red"></div>
    </>
  );
};

export default App;
