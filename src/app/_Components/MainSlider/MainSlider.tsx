"use client";
import React from "react";
import Image from "next/image";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import img1 from "../../../../public/images/slider-image-1.jpeg";
import img2 from "../../../../public/images/slider-image-2.jpeg";
import img3 from "../../../../public/images/slider-image-3.jpeg";
import img4 from "../../../../public/images/slider-2.jpeg";
import img5 from "../../../../public/images/grocery-banner.png";

export default function MainSlider() {
  return (
    <div className="w-[80%] mx-auto my-8">
    
      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        centeredSlides={false}
      >
      
        <SwiperSlide>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2000 }}
            loop
          >
            {[img1, img4, img5].map((bigImg, i) => (
              <SwiperSlide key={i}>
                <div className="h-[400px] relative overflow-hidden rounded-lg">
                  <Image
                    src={bigImg}
                    alt={`big-${i}`}
                    fill
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </SwiperSlide>

       
        <SwiperSlide>
          <div className="h-[400px] flex flex-col gap-2">
            <div className="h-1/2 relative overflow-hidden rounded-lg">
              <Image src={img2} alt="side-1" fill className="object-cover" />
            </div>
            <div className="h-1/2 relative overflow-hidden rounded-lg">
              <Image src={img3} alt="side-2" fill className="object-cover" />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
