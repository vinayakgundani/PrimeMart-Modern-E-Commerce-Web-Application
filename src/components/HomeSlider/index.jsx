

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import HomeCatSlider from '../HomeCatSlider/index.jsx';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import './styles.css';


// import required modules


export default function HomeSlider() {
  return (
    <>
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        navigation
        loop
        centeredSlides={true}
        slidesPerView={'auto'}
        spaceBetween={10}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,   // ✅ dots clickable
        }}
        className="mySwiper !p-4 mt-2 mb-2"
      >

        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider1.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover mt-3 "
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider2.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider3.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider4.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider5.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider6.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>
        <SwiperSlide className="!w-[80%]"><div className="rounded-xl overflow-hidden mx-2">
          <img
            src="/slider7.jpg"
            alt="banner"
            className="w-full h-[400px] object-cover"
          />
        </div></SwiperSlide>

      </Swiper>

    </>
  );
}
