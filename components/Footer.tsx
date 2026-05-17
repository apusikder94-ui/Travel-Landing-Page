import React from "react";
import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { Send } from "lucide-react";




const Footer = () => {
  return (
    <footer className="bg-[#181E4B] text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">

        {/* top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* logo */}
          <div className="lg:col-span-2">

            <h2 className="text-4xl font-bold mb-5">
              Jadoo.
            </h2>

            <p className="text-gray-300 leading-relaxed max-w-md">
              Book your trip in minute, get full control for much longer.
            </p>

            {/* social icons */}
            <div className="flex items-center gap-4 mt-8">

              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-all duration-300 cursor-pointer">
                <FaFacebook size={20} />
              </div>

              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-all duration-300 cursor-pointer">
                <BsInstagram size={20} />
              </div>

              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-all duration-300 cursor-pointer">
                <BsTwitter size={20} />
              </div>

            </div>

          </div>

          {/* company */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Company
            </h3>

            <div className="flex flex-col gap-4 text-gray-300">

              <Link href="/">
                About
              </Link>

              <Link href="/">
                Careers
              </Link>

              <Link href="/">
                Mobile
              </Link>

            </div>

          </div>

          {/* contact */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Contact
            </h3>

            <div className="flex flex-col gap-4 text-gray-300">

              <Link href="/">
                Help / FAQ
              </Link>

              <Link href="/">
                Press
              </Link>

              <Link href="/">
                Affiliates
              </Link>

            </div>

          </div>

          {/* more */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              More
            </h3>

            <div className="flex flex-col gap-4 text-gray-300">

              <Link href="/">
                Airline Fees
              </Link>

              <Link href="/">
                Airline
              </Link>

              <Link href="/">
                Low Fare Tips
              </Link>

            </div>

          </div>

        </div>

        {/* newsletter */}
        <div className="mt-20 border-t border-white/10 pt-10">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Subscribe to get information
              </h3>

              <p className="text-gray-300">
                Latest news and updates
              </p>
            </div>

            {/* input */}
            <div className="flex items-center bg-white rounded-full overflow-hidden w-full max-w-xl">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-6 py-4 text-gray-800 outline-none"
              />

              <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-6 py-4">
                <Send size={20} />
              </button>

            </div>

          </div>

        </div>

        {/* bottom */}
        <div className="mt-12 text-center text-gray-400 text-sm">
          © 2026 Jadoo. All rights reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;