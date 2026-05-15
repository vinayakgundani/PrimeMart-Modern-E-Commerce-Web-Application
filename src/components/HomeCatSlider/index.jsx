import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import "./styles.css";

export default function HomeCatSlider() {
  const categories = [
    { img: "catslider1.png", title: "Fashion" },
    { img: "catslider2.png", title: "Electronics" },
    { img: "catslider3.png", title: "Bags" },
    { img: "catslider4.png", title: "Footwear" },
    { img: "catslider5.png", title: "Groceries" },
    { img: "catslider6.png", title: "Beauty" },
    { img: "catslider7.png", title: "Wellness" },
    { img: "catslider8.png", title: "Jewellery" },
  ];

  return (
    <div className="home-cat-slider">
      <Swiper
        spaceBetween={0}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        breakpoints={{
          0: { slidesPerView: 2.5 },
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 7 },
        }}
        className="catSwiper"
      >
        {categories.map((cat, index) => (
          <SwiperSlide key={index}>
            <Link to='/keyword/{cat.title}'>
            <div className="cat-card">
              <img
                src={`/CatSliders/${cat.img}`}
                alt={cat.title}
                className="cat-img"
              />
              <p className="cat-title">{cat.title}</p>
            </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
