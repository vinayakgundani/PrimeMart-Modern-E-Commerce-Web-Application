import Rating from '@mui/material/Rating';
import { useState } from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import ProductZoom from "../../components/ProductZoom/index.jsx";
import "swiper/css/mousewheel";
import { FaShoppingCart } from "react-icons/fa";
// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel } from "swiper/modules";
import Button from '@mui/material/Button';

import "swiper/css";
import "swiper/css/navigation";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { GoGitCompare } from "react-icons/go";

import ProductSlider from "../../components/ProductSlider/index.jsx";
//counter btn

import { TextField } from "@mui/material";
import { styled } from "@mui/material/styles";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
const StyledButton = styled(Button)({
  minWidth: "40px",
  minHeight: "45px",
  padding: "6px",
  borderRadius: "6px",
  backgroundColor: "transparent",
  color: "#555",
  boxShadow: "none",
  "&:hover": {
    backgroundColor: "#e5e7eb",
    boxShadow: "none",
  },
});

const StyledInput = styled(TextField)({
  width: "50px",
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      border: "none",
    },
    "& input": {
      textAlign: "center",
      padding: "6px 0",
      fontSize: "15px",
      fontWeight: "500",
    },
  },
});


function ProductDetails() {
  const images = [
    "/Products/product10.jpg",
    "/Products/product10b.jpg",
    "/Products/product10c.jpg",
    "/Products/product10d.jpg",
    "/Products/product1.jpg",
    "/Products/product2.jpg",
  ];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [liked, setLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
const [reviewRating, setReviewRating] = useState(0);


  const [count, setCount] = useState(1);
  const handleChange = (event) => {
    setCount(Math.max(Number(event.target.value), 1));
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="py-5">
        <div className="container">
          <Breadcrumbs aria-label="breadcrumb">
            <Link underline="none" color="inherit" href="/">
              Home
            </Link>
            <Link underline="none" color="inherit" href="#">
              Fashion
            </Link>
          </Breadcrumbs>
        </div>
      </div>

      <section className="bg-white py-10">
        <div className="container mx-auto max-w-6xl">
          <div className="flex gap-10 items-start">

            {/* ================= LEFT SIDE ================= */}
            <div className="flex gap-4 w-[52%]">

              {/* Vertical Swiper Thumbnails */}
              <div className="w-[90px] h-[600px]">
                <Swiper
                  direction="vertical"
                  slidesPerView={4}
                  spaceBetween={8}
                  mousewheel={{
                    forceToAxis: true,
                    sensitivity: 1,
                  }}
                  modules={[Navigation, Mousewheel]}
                  className="h-full"
                >
                  {images.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={img}
                        onClick={() => setActiveImage(img)}
                        className={`w-full h-[90px] object-cover border rounded cursor-pointer transition
                        ${activeImage === img
                            ? "border-red-500"
                            : "border-gray-300 opacity-80 hover:opacity-100"
                          }`}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Main Image */}
              <div className="w-[450px] h-[470px] border rounded-lg overflow-hidden shadow-sm bg-white">
                <ProductZoom image={activeImage} />
              </div>
            </div>

            {/* ================= RIGHT SIDE ================= */}
            <div className="w-[48%] mr-5">

              {/* Title */}
              <h1 className="text-2xl font-semibold mb-3">
                Chikankari Woven Kurta
              </h1>

              {/* Brand + Rating */}
              <div className="flex items-center gap-3 mb-4 text-sm">
                <span className="text-gray-500">Brands :</span>
                <span className="font-medium">House of Chikankari</span>

                <Rating
                  value={4}
                  precision={0.5}
                  readOnly
                  size="small"
                />

                <span className="text-gray-500">(31 Reviews)</span>
              </div>


              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-gray-400 line-through">
                  Rs: 1350
                </span>
                <span className="text-red-500 text-xl font-bold">
                  Rs: 1200
                </span>
              </div>

              {/* Stock */}
              <div className="mb-4">
                <span className="bg-green-100 text-green-600 text-xs font-semibold px-3 py-1 rounded-full">
                  IN STOCK
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
              </p>

              {/* Size */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Size:</h4>
                <div className="flex gap-3">
                  {["S", "M", "L"].map((size, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSize(size)}
                      className={`border px-4 py-2 rounded-md text-sm transition
      ${selectedSize === size
                          ? "bg-[#ff5252] text-white border-[#ff5252]"
                          : "border-gray-300 hover:border-red-500 hover:text-red-500"
                        }
    `}
                    >
                      {size}
                    </button>
                  ))}

                </div>
              </div>

              {/* Quantity + Add to Cart */}
              <div className="flex items-center gap-5">
                <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden h-[45px]">


                  <StyledButton
                    onClick={() => setCount((prev) => prev - 1)}
                    disabled={count === 1}
                  >
                    <RemoveIcon fontSize="small" />
                  </StyledButton>

                  <StyledInput
                    size="small"
                    value={count}
                    onChange={handleChange}
                  />

                  <StyledButton
                    onClick={() => setCount((prev) => prev + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </StyledButton>

                </div>


                <div className="flex items-center gap-3 mt-auto">

                  <Button
                    variant="contained"
                    className="!bg-[#ff5252] gap-2 !capitalize hover:!bg-[#e04848] !h-[45px]"
                  >

                    <FaShoppingCart size={20} />
                    Add To Cart
                  </Button>

                </div>
                <div className="flex items-center gap-2">

                  <Button
                    onClick={() => setLiked(!liked)}
                    disableRipple
                    variant="outlined"
                    sx={{
                      minWidth: 0,
                      width: 45,
                      height: 45,
                      padding: 0,
                      borderRadius: "6px",
                      borderColor: liked ? "#ff5252" : "#d1d5db",
                      color: "#ff5252",
                      "&:hover": {
                        borderColor: "#ff5252",
                        backgroundColor: "rgba(255,82,82,0.08)",
                      },
                    }}
                  >
                    {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </Button>

                  <Button
                    disableRipple
                    variant="outlined"
                    sx={{
                      minWidth: 0,
                      width: 45,
                      height: 45,
                      padding: 0,
                      borderRadius: "6px",
                      borderColor: "#d1d5db",
                      color: "#ff5252",
                      "&:hover": {
                        borderColor: "#ff5252",
                        backgroundColor: "rgba(255,82,82,0.08)",
                      },
                    }}
                  >
                    <GoGitCompare size={20} />
                  </Button>

                </div>




              </div>

            </div>
          </div>
        </div>

        <div className="container pt-10">

          {/* Tabs */}
          <div className="flex items-center gap-8 mb-5">

            <span
              onClick={() => setActiveTab(0)}
              className={`cursor-pointer text-[17px] font-[500] transition
        ${activeTab === 0 ? "text-[#ff5252]" : "text-gray-700 hover:text-[#ff5252]"}
      `}
            >
              Description
            </span>

            <span
              onClick={() => setActiveTab(1)}
              className={`cursor-pointer text-[17px] font-[500] transition
        ${activeTab === 1 ? "text-[#ff5252]" : "text-gray-700 hover:text-[#ff5252]"}
      `}
            >
              Product Details
            </span>

            <span
              onClick={() => setActiveTab(2)}
              className={`cursor-pointer text-[17px] font-[500] transition
        ${activeTab === 2 ? "text-[#ff5252]" : "text-gray-700 hover:text-[#ff5252]"}
      `}
            >
              Reviews (5)
            </span>

          </div>

          {/* Content Box */}
          <div className="shadow-md w-full py-8 px-8 rounded-md bg-white">

            {activeTab === 0 && (
              <>
                <p className="text-gray-600 mb-4">
                  The best is yet to come! Give your walls a voice with a framed poster. This aesthethic, optimistic poster will look great in your desk or in an open-space office. Painted wooden frame with passe-partout for more depth.

                </p>

                <h4 className="font-semibold mb-2">Lightweight Design</h4>
                <p className="text-gray-600 mb-4">
                  Designed with a super light geometric case, the Versa family watches are slim, casual and comfortable enough to wear all day and night. Switch up your look with classic, leather, metal and woven accessory bands. Ut elit tellus, luctus dec ullamcorper mattis, pulvinar dapibus leo.
                </p>

                <h4 className="font-semibold mb-2">Free Shipping & Return</h4>
                <p className="text-gray-600 mb-4">
                  We offer free shipping for products on orders above $50 and offer free delivery for all over on US
                </p>
                <h4 className="font-semibold mb-2">
                  Money Back Guarantee</h4>
                <p className="text-gray-600 mb-4">We guarantee our products and you could get back all of your money anytime you want in 30 days.</p>
                <h4 className="font-semibold mb-2">
                  Online Support</h4>
                <p className="text-gray-600 mb-4">You Will get 24 hour support with this purchase product and you can return it within 30 days for an exchange or refund.</p>
              </>
            )}

            {activeTab === 1 && (
              <div className="overflow-hidden rounded-md border border-gray-200">
                <table className="w-full text-sm text-left text-gray-700">

                  <tbody className="divide-y divide-gray-200">

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50 w-1/2">
                        Stand Up
                      </td>
                      <td className="px-6 py-4">
                        35"L x 24"W x 37-45"H (front to back wheel)
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Folded (w/o wheels)
                      </td>
                      <td className="px-6 py-4">
                        32.5"L x 18.5"W x 16.5"H
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Folded (w/ wheels)
                      </td>
                      <td className="px-6 py-4">
                        32.5"L x 24"W x 18.5"H
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Door Pass Through
                      </td>
                      <td className="px-6 py-4">
                        24"
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Frame
                      </td>
                      <td className="px-6 py-4">
                        Aluminum
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Weight (w/o wheels)
                      </td>
                      <td className="px-6 py-4">
                        20 LBS
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Weight Capacity
                      </td>
                      <td className="px-6 py-4">
                        60 LBS
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Width
                      </td>
                      <td className="px-6 py-4">
                        24"
                      </td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-medium bg-gray-50">
                        Handle height (ground to handle)
                      </td>
                      <td className="px-6 py-4">
                        37-45"
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>
            )}


          {activeTab === 2 && (
  <div className="mt-2">

    {/* ================= REVIEWS LIST (WHITE BG) ================= */}
<div className="bg-white rounded-xl shadow-sm p-6 max-h-[350px] overflow-y-auto review-scroll">

  <h3 className="text-lg font-semibold mb-6">
    Customer Reviews
  </h3>

  <div className="space-y-6">

    {/* Review 1 */}
    <div className="flex gap-4 items-start ">
      <img
        src="https://i.pravatar.cc/50?img=12"
        alt="profile"
        className="w-12 h-12 rounded-full object-cover shrink-0"
      />

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-sm">Rinku Verma</h4>
            <p className="text-xs text-gray-500">2024-12-01</p>
          </div>
          <Rating value={5} readOnly size="small" />
        </div>

        <p className="text-gray-600 mt-3 text-sm leading-relaxed max-w-[750px]">
          Excellent product quality. Fabric feels premium and stitching is very neat.
          Delivery was quick and packaging was secure.
        </p>
      </div>
    </div>

    <div className="border-b"></div>

    {/* Review 2 */}
    <div className="flex gap-4 items-start ">
      <img
        src="https://i.pravatar.cc/50?img=32"
        alt="profile"
        className="w-12 h-12 rounded-full object-cover shrink-0"
      />

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-sm">Anjali Sharma</h4>
            <p className="text-xs text-gray-500">2024-11-28</p>
          </div>
          <Rating value={4} readOnly size="small" />
        </div>

        <p className="text-gray-600 mt-3 text-sm leading-relaxed max-w-[750px]">
          Good product overall. Size runs slightly small but material quality is nice.
          Would recommend ordering one size up.
        </p>
      </div>
    </div>

    <div className="border-b"></div>

    {/* Review 3 */}
    <div className="flex gap-4 items-start ">
      <img
        src="https://i.pravatar.cc/50?img=18"
        alt="profile"
        className="w-12 h-12 rounded-full object-cover shrink-0"
      />

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-sm">Karan Mehta</h4>
            <p className="text-xs text-gray-500">2024-11-20</p>
          </div>
          <Rating value={3} readOnly size="small" />
        </div>

        <p className="text-gray-600 mt-3 text-sm leading-relaxed max-w-[750px]">
          Product is decent for the price range. Fabric is okay but could be softer.
          Delivery experience was smooth.
        </p>
      </div>
    </div>

    <div className="border-b"></div>

    {/* Review 4 (Long Review Test) */}
    <div className="flex gap-4 items-start ">
      <img
        src="https://i.pravatar.cc/50?img=45"
        alt="profile"
        className="w-12 h-12 rounded-full object-cover shrink-0"
      />

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-sm">Priya Nair</h4>
            <p className="text-xs text-gray-500">2024-11-10</p>
          </div>
          <Rating value={5} readOnly size="small" />
        </div>

        <p className="text-gray-600 mt-3 text-sm leading-relaxed max-w-[750px]">
          Absolutely loved this product! The fabric exceeded expectations and
          feels extremely comfortable for daily wear. I washed it multiple times
          and there is no color fade. Stitching quality is impressive and finishing
          details are excellent. Definitely worth the price.
        </p>
      </div>
    </div>

  </div>
</div>



    {/* ================= ADD REVIEW SECTION ================= */}
    <div className="bg-[#fff1f1] rounded-xl p-8 mt-8">

      <h3 className="text-lg font-semibold mb-4">
        Add a Review
      </h3>

      <textarea
        placeholder="Write your review..."
        className="w-full h-32 rounded-lg border border-gray-300 p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#ff5252] bg-white"
      ></textarea>

      {/* Rating Selector */}
      <div className="mt-4">
        <Rating
          value={reviewRating}
          onChange={(event, newValue) => {
            setReviewRating(newValue);
          }}
          precision={1}
          size="medium"
        />
      </div>

      {/* Submit Button */}
      <Button
        variant="contained"
        className="!bg-[#ff5252] !h-[45px] !font-semibold !px-6 !mt-5 !capitalize hover:!bg-[#e04848]"
      >
        Submit Review
      </Button>

    </div>

  </div>
)}



          </div>
        </div>

        <div className='px-10 py-5 mt-5'>
          <h2 className="font-[600] text-[20px]">Related Products</h2>
          <ProductSlider items={10} />
          
        </div>

      </section>
    </>
  );
}

export default ProductDetails;
