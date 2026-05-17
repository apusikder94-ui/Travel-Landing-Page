import React from "react";
import img1 from "@/public/Rectangle 14 (1).jpg";
import img2 from "@/public/Rectangle 14 (3).png";
import img3 from "@/public/Rectangle 14 (4).png";
import Image from "next/image";
import { Send } from "lucide-react";

const Destinations = () => {
  const card = [
    {
      id: 1,
      img: img1,
      name: "Rome, Italy",
      day: "10 Days Trip",
      price: "$5.42k",
    },
    {
      id: 2,
      img: img2,
      name: "London, UK",
      day: "12 Days Trip",
      price: "$4.2k",
    },
    {
      id: 3,
      img: img3,
      name: "Full Europe",
      day: "28 Days Trip",
      price: "$15k",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 py-24">
      
      {/* heading */}
      <div className="flex flex-col gap-2 items-center text-center mb-16">
        <p className="text-lg text-orange-500 font-medium">
          Top Selling
        </p>

        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
          Top Destinations
        </h3>
      </div>

      {/* cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {card.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* image */}
            <div className="overflow-hidden">
              <Image
                src={c.img}
                alt={c.name}
                className="w-full h-87 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* content */}
            <div className="p-6 space-y-5">

              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">
                  {c.name}
                </h4>

                <p className="text-orange-500 font-bold">
                  {c.price}
                </p>
              </div>

              <div className="flex items-center gap-2 text-gray-500">
                <Send size={18} />
                <p>{c.day}</p>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Destinations;