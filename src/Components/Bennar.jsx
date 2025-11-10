import React from "react";
import img1 from "../assets/B1.png";
import img2 from "../assets/B2.png";
import img3 from "../assets/B3.png";

const Bennar = () => {
  return (
    <div className="carousel w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden mt-16 bg-base-200 relative">


      <div id="slide1" className="carousel-item relative w-full h-full">
        <img
          src={img1}
          className="w-full h-full object-cover bg-cover bg-center relative"
          alt="Slide 1"
        />
        <div
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4  bg-black/40">
          <div className="max-w-lg text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 drop-shadow-lg">
              Welcome !
            </h1>
            <p className="text-sm sm:text-base md:text-lg mb-6 drop-shadow-md">
              Toys spark imagination and creativity in every child. They bring joy, adventure, and endless learning opportunities. Crafted with care and designed for fun, each toy inspires curiosity and discovery in its own unique way. From building dreams to creating stories, toys turn ordinary moments into magical memories
            </p>
            <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-0 shadow-lg hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>
        </div>

        <div className="absolute left-2 right-2 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide3" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❮</a>
          <a href="#slide2" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❯</a>
        </div>
      </div>


      <div id="slide2" className="carousel-item relative w-full h-full">
        <img
          src={img2}
          className="w-full h-full object-cover bg-cover bg-center relative"
          alt="Slide 2"
        />
        <div
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4  bg-black/40">
          <div className="max-w-lg text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 drop-shadow-lg">
              Hello there
            </h1>
            <p className="text-sm sm:text-base md:text-lg mb-6 drop-shadow-md">
             Toys spark imagination and creativity in every child. They bring joy, adventure, and endless learning opportunities. Crafted with care and designed for fun, each toy inspires curiosity and discovery in its own unique way. From building dreams to creating stories, toys turn ordinary moments into magical memoriesisi.
            </p>
            <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-0 shadow-lg hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>
        </div>
        <div className="absolute left-2 right-2 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide1" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❮</a>
          <a href="#slide3" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❯</a>
        </div>
      </div>


      <div id="slide3" className="carousel-item relative w-full h-full">
        <img
          src={img3}
          className="w-full h-full object-cover bg-cover bg-center relative"
          alt="Slide 3"
        />
        <div
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4  bg-black/40">
          <div className="max-w-lg text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 drop-shadow-lg">
              Hello there
            </h1>
            <p className="text-sm sm:text-base md:text-lg mb-6 drop-shadow-md">
              Toys spark imagination and creativity in every child. They bring joy, adventure, and endless learning opportunities. Crafted with care and designed for fun, each toy inspires curiosity and discovery in its own unique way. From building dreams to creating stories, toys turn ordinary moments into magical memories
            </p>
            <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-0 shadow-lg hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>
        </div>
        <div className="absolute left-2 right-2 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide2" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❮</a>
          <a href="#slide1" className="btn btn-circle bg-white/70 hover:bg-white text-black text-lg sm:text-xl">❯</a>
        </div>
      </div>

    </div>
  );
};

export default Bennar;