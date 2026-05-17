import React from "react";
import logo from "@/public/Logo.png";
import Image from "next/image";
const Navbar = () => {
  const menu = [
    {
      id: 1,
      name: "Desitnations",
    },
    {
      id: 2,
      name: "Hotels",
    },
    {
      id: 3,
      name: "Flight",
    },
    {
      id: 4,
      name: "Bookings",
    },
  ];
  return (
    <div className="border-b border-black/10 fixed top-0 right-0 left-0 backdrop-blur-2xl z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between text-gray-600 ">
        {/* logo section */}
        <div className="flex items-center justify-center">
          <Image className="h-6 w-auto" src={logo} alt="img" />
        </div>
        {/* menu section */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-8">
            {menu.map((m) => (
              <div className="cursor-pointer group transition-colors duration-300">
                <p className="font-semibold text-sm group-hover:text-blue-600">
                  {m.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* cta section */}
        <div className="flex items-center justify-center gap-5">
          <button className="border px-8 rounded-xl py-1.5 font-semibold text-sm hover:bg-blue-600 hover:text-white transition-colors duration-300">
            Login
          </button>
          <button className="bg-blue-600 px-8 py-1.5 rounded-xl text-white text-sm font-semibold">
            Sign up
          </button>
        </div>
        {/* mobile menu section */}
      </div>
    </div>
  );
};

export default Navbar;
