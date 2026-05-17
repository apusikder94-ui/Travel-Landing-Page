import React from "react";
import img1 from "@/public/Group 51.png";
import img2 from "@/public/Group 50.png";
import img3 from "@/public/Group 49.png";
import img4 from "@/public/Group 48.png";
import Image from "next/image";
const Service = () => {
  const services = [
    {
      id: 1,
      img: img1,
      name: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      id: 2,
      img: img2,
      name: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      id: 3,
      img: img3,
      name: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      id: 4,
      img: img4,
      name: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      <div className="flex flex-col items-center gap-3 mb-16">
        <p className="text-lg text-gray-700 ">CATEGORY</p>
        <h3 className="text-4xl font-bold text-gray-900 text-center">
          We Offer Best Services
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {services.map((s) => (
          <div className="flex flex-col gap-6 items-center hover:border p-6 rounded-2xl hover:shadow-2xl  hover:shadow-amber-500">
            <Image className="h-20 w-20 object-contain" src={s.img} alt="img" />
            <p className="text-lg text-gray-800 text-center font-semibold">{s.name}</p>
            <p className="text-center text-gray-600 text-base">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
