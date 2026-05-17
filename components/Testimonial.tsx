import React from "react";
import Image from "next/image";

import user1 from "@/public/user1.avif";
import user2 from "@/public/user1.avif";
import user3 from "@/public/user1.avif";
import { Star } from "lucide-react";

const Testimonial = () => {

  const reviews = [
    {
      id: 1,
      img: user1,
      name: "Mike Taylor",
      role: "Traveler",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, adipisci. Lorem ipsum dolor sit amet.",
    },

    {
      id: 2,
      img: user2,
      name: "Sarah Johnson",
      role: "Tourist",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, adipisci. Lorem ipsum dolor sit amet.",
    },

    {
      id: 3,
      img: user3,
      name: "David Smith",
      role: "Backpacker",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, adipisci. Lorem ipsum dolor sit amet.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">

      {/* heading */}
      <div className="text-center mb-16">
        <p className="text-orange-500 font-medium text-lg mb-3">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          What People Say About Us
        </h2>
      </div>

      {/* cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >

            {/* top */}
            <div className="flex items-center gap-4 mb-6">

              <Image
                src={review.img}
                alt={review.name}
                className="w-16 h-16 rounded-full object-cover"
              />

              <div>
                <h4 className="text-xl font-semibold text-gray-800">
                  {review.name}
                </h4>

                <p className="text-gray-500">
                  {review.role}
                </p>
              </div>

            </div>

            {/* stars */}
            <div className="flex items-center gap-1 mb-4 text-yellow-500">
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
            </div>

            {/* review */}
            <p className="text-gray-600 leading-relaxed">
              {review.review}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Testimonial;