import React from "react";
import Image from "next/image";
import img from "@/public/Image.png";

import { MapPinned, CreditCard, PlaneTakeoff } from "lucide-react";

const BookAtrip = () => {
  const steps = [
    {
      id: 1,
      icon: <MapPinned size={24} />,
      title: "Choose Destination",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, consequatur.",
      bg: "bg-yellow-500",
    },

    {
      id: 2,
      icon: <CreditCard size={24} />,
      title: "Make Payment",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, consequatur.",
      bg: "bg-orange-500",
    },

    {
      id: 3,
      icon: <PlaneTakeoff size={24} />,
      title: "Reach Airport on Selected Date",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, consequatur.",
      bg: "bg-cyan-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* left content */}
        <div>
          <p className="text-lg font-medium text-orange-500 mb-3">
            Easy and Fast
          </p>

          <h3 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 max-w-xl mb-12">
            Book Your Next Trip In 3 Easy Steps
          </h3>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start gap-5">
                {/* icon */}
                <div
                  className={`${step.bg} text-white p-4 rounded-2xl shadow-md`}
                >
                  {step.icon}
                </div>

                {/* text */}
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold text-gray-800">
                    {step.title}
                  </h4>

                  <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* right image */}
        <div className="relative h-120 md:160 flex items-center justify-center">
          {/* blur background */}
          <div className="absolute w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-40"></div>
          <Image
            src={img}
            fill
            alt="Trip Image"
            className=" object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default BookAtrip;
