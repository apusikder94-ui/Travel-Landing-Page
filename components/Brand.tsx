import React from "react";
import logo from "@/public/logos.png";
import Image from "next/image";
const Brand = () => {
  return (
    <div className="hidden md:block">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <Image src={logo} alt="logo" />
      </div>
    </div>
  );
};

export default Brand;
