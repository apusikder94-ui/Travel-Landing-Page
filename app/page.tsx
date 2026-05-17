import BookAtrip from "@/components/BookAtrip";
import Brand from "@/components/Brand";
import Destinations from "@/components/Destinations";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Service from "@/components/Service";
import Subscribe from "@/components/Subscribe";
import Testimonial from "@/components/Testimonial";
import React from "react";

const page = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero/>
      <Service/>
      <Destinations/>
      <BookAtrip/>
      <Testimonial/>
      <Brand/>
      <Subscribe/>
      <Footer/>
    </div>
  );
};

export default page;
