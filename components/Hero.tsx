import { Play } from "lucide-react";
import Image from "next/image";
import React from "react";

import heroImg from "@/public/Traveller 1.png";
import bgImg from "@/public/Decore@2x.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background Shape */}
      <div className="absolute top-0 right-0">
        <Image
          src={bgImg}
          alt="background"
          className="w-150 h-120 md:h-auto md:w-200 object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 min-h-screen grid grid-cols-1 md:grid-cols-2 items-center md:gap-12 pt-28 md:pt-0 relative z-10">
        <div className="absolute h-100 w-200 bg-yellow-200 rounded-full blur-3xl opacity-30 -z-10"></div>
        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
          <h4 className="text-sm md:text-lg font-bold uppercase text-red-500 tracking-wide">
            Best Destinations around the world
          </h4>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-blue-950">
            Travel, enjoy <br />
            and live a new <br />
            and full life
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
            <button className="bg-yellow-400 hover:bg-yellow-500 transition px-8 py-2 md:py-4 rounded-xl font-medium shadow-md text-sm md:text-lg">
              Find out more
            </button>

            <div className="flex items-center gap-3 cursor-pointer">
              <div className="bg-red-500 p-2 rounded-full shadow-lg">
                <Play size={18} className="text-white fill-white" />
              </div>

              <p className="text-gray-700 font-medium text-sm md:text-lg">
                Play Demo
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-150 sm:h-125 md:h-175 flex items-center justify-center right-12">
          <div className="absolute h-90 w-90 bg-blue-500 blur-3xl opacity-40"></div>
          <Image
            src={heroImg}
            alt="Traveller"
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
