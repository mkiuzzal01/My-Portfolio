import React from "react";
import About_Me from "../About_Me/About_Me";
import Skills from "../Skills/Skills";
import Banner from "../Banner/Banner";
import Experience from "../Experience/Experience";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <About_Me></About_Me>
      <Skills></Skills>
      <Experience></Experience>
    </div>
  );
};

export default Home;
