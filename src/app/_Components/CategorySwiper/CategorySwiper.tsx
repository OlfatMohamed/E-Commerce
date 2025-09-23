"use client";
import React from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

type Category = {
  _id: string;
  name: string;
  image: string;
};

export default function CategorySwiper({ data }: { data: any }) {
  const categories: Category[] = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
    ? data.data
    : [];

  if (categories.length === 0) {
  
    return <p className="text-center text-red-500">no data found</p>;
  }

  return (
    <div className="flex justify-center my-8">
      
      <div className="w-[80%]">
        <Swiper
          spaceBetween={10}
          slidesPerView={6}
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 6 },
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category._id} className="flex flex-col items-center">
              <img
                alt={category.name}
                src={category.image}
                className="w-full object-cover h-[250px] rounded-lg"
              />
              <p className="text-center mt-2 font-medium">{category.name}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
