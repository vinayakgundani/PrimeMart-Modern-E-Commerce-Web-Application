import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import React from "react";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import { FaShoppingCart } from "react-icons/fa";

function MyListItems() {

  const products = [1,2,3,4,5];

  return (
    <div className="w-full">

      <div className="card bg-white p-5 shadow-md rounded-md">

        <div className="border-b pb-3 mb-4">
          <h2 className="text-[18px] font-[600]">My List Items</h2>
          <p className="text-[13px] text-gray-600">
            There are <span className="font-bold text-red-500">2</span> items in your List.
          </p>
        </div>

        {products.map((item,index)=>(
          
          <div
            key={index}
            className="cartitem w-full flex items-center gap-5 border-b border-[rgba(0,0,0,0.1)] pb-5 mb-5"
          >

            <div className="img w-[120px] h-[120px] rounded-md overflow-hidden">
              <Link to="/product/1" className="group block h-full">
                <img
                  src="/Products/product2.jpg"
                  alt="Product"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </Link>
            </div>

            <div className="info flex-1 relative">

              <IoCloseSharp className="cursor-pointer absolute top-0 right-0 text-[22px] link transition-all" />

              <span className="text-[13px] text-gray-500">Sangria</span>

              <h3 className="text-[15px] font-[500] leading-5 mt-1">
                <Link
                  to="/product/1"
                  className="link hover:text-red-500 transition"
                >
                  A-Line Kurti With Sharara & Dupatta
                </Link>
              </h3>

              <Rating value={5} readOnly size="small" />

              <div className="flex items-center gap-3 mt-3">

                <span className="line-through text-gray-500 text-[14px] font-[500]">
                  $128.00
                </span>

                <span className="text-primary text-[14px] font-[600]">
                  $58.00
                </span>

                <span className="text-green-600 text-[14px] font-[600]">
                  55% OFF
                </span>

              </div>

              <div className="flex items-center mt-4 gap-3">

                <Button
                  variant="contained"
                  className="!bg-[#ff5252] gap-2 !capitalize hover:!bg-[#e04848]"
                >
                  <FaShoppingCart size={18} />
                  Add To Cart
                </Button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MyListItems;