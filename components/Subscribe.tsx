import React from "react";
import Image from "next/image";
import img from "@/public/Group 78 (1).png";
import { Button } from "./ui/button";

const Subscribe = () => {
  return (
    <div className="w-full py-24">

      {/* full width container */}
      <div className="relative w-full min-h-95 flex items-center justify-center overflow-hidden max-w-7xl mx-auto">

        {/* background image full width */}
        <Image
          src={img}
          alt="subscribe bg"
          fill
          className="object-cover"
        />

        {/* soft white overlay */}
        <div className="absolute inset-0 bg-white/10"></div>

        {/* content */}
        <div className="relative z-10 max-w-3xl w-full px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Subscribe to get the latest updates
          </h2>

          <p className="text-gray-600 mb-10">
            Join our newsletter and get travel deals, offers and news about Jadoo.
          </p>

          {/* input box */}
          <div className="flex sm:flex-row items-center gap-4 bg-white p-3 rounded-full shadow-lg relative">

            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3 rounded-full outline-none text-gray-700 bg-white"
            />

            <Button className="bg-orange-500 hover:bg-orange-600 transition text-white font-semibold px-3 md:py-3 rounded-full sm:w-auto absolute right-3 w-23 py-5 ">
              Subscribe
            </Button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Subscribe;