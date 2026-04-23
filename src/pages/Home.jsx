import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Destinations from "../components/Destinations";
import HowItWorks from "../components/HowItWorks";

function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Destinations />
      <HowItWorks />
    </main>
  );
}

export default Home;
