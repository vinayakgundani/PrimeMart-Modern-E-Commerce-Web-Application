import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import "swiper/css";
import "./styles.css";

function AddsBannerSlider({items}) {
  const adds = [
    { img: "addslider1.png", title: "Buy Men's Bags", price: "₹900" },
    { img: "addslider2.jpg", title: "Buy Apple iPhone", price: "₹75000" },
    { img: "addslider3.jpg", title: "Buy Men's Footwear", price: "₹1500" },
    { img: "addslider4.jpg", title: "Buy Women Fashion", price: "₹999" },
  ];

  return (
    <div className="adds-wrapper">
      <Swiper
        slidesPerView={items}
        spaceBetween={16}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: items },
        }}
      >
        {adds.map((add, index) => (
          <SwiperSlide className="px-3 py-2" key={index}>
            <div
              className={`transition-transform duration-300 hover:scale-105 overlay-card ${
                index >= 2 ? "overlay-right" : "overlay-left"
              }`}
              style={{
                backgroundImage: `url(/AddSliders/${add.img})`,
              }}
            >
              <div className="adds-overlay">
                <div className="adds-content">
                  <h3>{add.title}</h3>
                  <span className="adds-price">{add.price}</span>
                  <br />

                  <Link
                    to={`/keyword/${add.title}`}
                    className="adds-cta"
                  >
                    SHOP NOW
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default AddsBannerSlider;
