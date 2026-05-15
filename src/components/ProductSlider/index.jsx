
import { Swiper, SwiperSlide } from "swiper/react";

import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from 'swiper/modules';
import ProductItem from "../ProductItem";

function ProductSlider(props) {


  const Products = [{
    img2: "product1.jpg",
    img:"product1b.jpg",
    brand: "svin",
    title: "Men Alias-N Regular Fit Shirt",

    oldPrice: 3000,
    newPrice: 2700,
  },
  {
    img2: "product2.jpg",
    img:"product2b.jpg",
    brand: "Sangria",
    title: "A-Line Kurti With Sharara & Dupatta",

    oldPrice: 1450,
    newPrice: 1300,
  }, {
    img2: "product3.jpg",
    img:"product3b.webp",
    brand: "House of Chikankari",
    title: "Chikankari Woven Kurta",

    oldPrice: 1350,
    newPrice: 1200,
  }, {
    img2: "product4.jpg",
    img:"product4b.webp",
    brand: "RARE RABBIT",
    title: "Men Layerr Regular Fit Spread Collar Cotton Shirt",

    oldPrice: 1200,
    newPrice: 950,
  }, {
    img2: "product5.webp",
    img:"product5b.webp",
    brand: "EYEBOGLER",
    title: "EYEBOGLER Polo Tshirts for Men | ",

    oldPrice: 995,
    newPrice: 785,
  }, {
    img2: "product6.webp",
    img:"product6b.webp",
    brand: "EYEBOGLER",
    title: "EYEBOGLER Teal Tshirts",

    oldPrice: 950,
    newPrice: 650,
  }, {
    img2: "product7.jpg",
    img:"product7b.webp",
    brand: "GESPO",
    title: "GESPO Peach Solid Mandarin Collar Half Sleeve Casual T-Shirt",

    oldPrice: 2000,
    newPrice: 1500,
  }, {
    img2: "product8.webp",
    img:"product8b.webp",
    brand: "Deel band",
    title: "Deel Band Women Rayon Embroidered Kurta Pant Dupatta Set",

    oldPrice: 1800,
    newPrice: 1000,
  }, {
    img2: "product9.webp",
    img:"product9b.webp",
    brand: "BUSHIRT",
    title: "Men Shirt",

    oldPrice: 1200,
    newPrice: 950,
  }, {
    img2: "product10.jpg",
    img:"product10b.jpg",
    brand: "Ishin",
    title: "Women Red Round Neck Kurta Pant Set With Dupatta",

    oldPrice: 800,
    newPrice: 550,
  }, {
    img2: "product11.jpg",
    img:"product11b.webp",
    brand: "Glowworld",
    title: "Glowworld Women Blue Printed Cotton Kurta",

    oldPrice: 480,
    newPrice: 100,
  }, {
    img2: "product12.jpg",
    img:"product12b.webp",
    brand: "SIRIL",
    title: "Siril Georgette Brown Color Saree with Blouse piece",

    oldPrice: 490,
    newPrice: 460,
  }, {
    img2: "product13.webp",
    img:"product13b.webp",
    brand: "Trilok Fabrics",
    title: "Buy New Trend Women Black Cotton Blend Top ",

    oldPrice: 2200,
    newPrice: 1500,
  }, {
    img2: "product14.webp",
    img:"product14b.webp",
    brand: "V-Mart",
    title: "Glito Black Solid Dry-Fit Regular Fit Sports Wear Jacket/Upper For Men",

    oldPrice: 490,
    newPrice: 460,
  }, {
    img2: "product15.jpg",
    img:"product15b.jpg",
    brand: "V-Mart",
    title: "Black solid casual shirt",

    oldPrice: 495,
    newPrice: 395,
  }, {
    img2: "product16.jpg",
    img:"product16b.webp",
    brand: "VNEED",
    title: "VNEED Women Embroidered Rayon Kurta Pant Set | Kurta set for Women | Ethnic Kurta Set for Women (set of 1) (5XL)",

    oldPrice: 490,
    newPrice: 450,
  }, {
    img2: "product17.webp",
    img:"product17b.webp",
    brand: "SIRIL",
    title: "Sheetal prostitute Pink Color Saree with Blouse piece",

    oldPrice: 650,
    newPrice: 500,
  }, {
    img2: "product18.jpg",
    img:"product18b.webp",
    brand: "Altecia",
    title: "Altecia Tie and Dye Jogger with Baggy Trouser with t-shirt",

    oldPrice: 3000,
    newPrice: 450,
  }, {
    img2: "product19.webp",
    img:"product19b.webp",
    brand: "Tazo",
    title: "Siril Poly Silk White & Beige Color Saree With Blouse Piece",

    oldPrice: 2000,
    newPrice: 1500,
  }, {
    img2: "product20.webp",
    img:"product20b.webp",
    brand: "CLOSWIF",
    title: "Siril Poly Silk White & Beige Color Saree With Blouse Piece ",

    oldPrice: 500,
    newPrice: 450,
  }, {
    img2: "product21.jpg",
    img:"product21b.jpg",
    brand: "Altecia",
    title: "Cotton Co Ord Set-Tie & Dye Tracksuit with Insert Pockets-Women Tie & Dye 2-Piece Co-Ord Set-1PAIR (Size-XL)",

    oldPrice: 780,
    newPrice: 650,
  },];



  return (
    <div className="ProductSlider  py-5">

      <Swiper
        spaceBetween={20}
        navigation
        modules={[Navigation]}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 }, // desktop
          1280: { slidesPerView: 6 }, // large screens
        }}
      >

        {Products.map((product, index) => (
          <SwiperSlide key={index}>
            <ProductItem product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductSlider; 