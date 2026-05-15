import React from "react";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";
import { MdOutlineZoomOutMap } from "react-icons/md";
import IconButton from "@mui/material/IconButton";
import { FaShoppingCart } from "react-icons/fa";
import { Mycontext } from "../../App.jsx";

function ProductItemList({ product }) {

   const context= React.useContext(Mycontext);
  return (
    <div className="w-full bg-white border border-[rgba(0,0,0,0.1)] rounded-xl p-4 flex gap-6 hover:shadow-lg transition-shadow duration-300">

      {/* ================= IMAGE SECTION ================= */}
      <div className="relative w-[220px] min-w-[220px] h-[220px] overflow-hidden rounded-md group">

        {/* Main Image */}
        <img
          className="w-full h-full object-cover"
          src={`../Products/${product.img}`}
          alt={product.title}
        />

        {/* Hover Image */}
        <img
          className="w-full h-full object-cover opacity-0 group-hover:opacity-100 absolute top-0 left-0 transition-opacity duration-500"
          src={`../Products/${product.img2}`}
          alt={product.title}
        />

        {/* Discount Badge */}
        <span className="absolute top-2 left-2 bg-[#ff5252] text-white text-[12px] px-3 py-1 rounded-full font-[600] z-10">
          10%
        </span>

        {/* Hover Action Icons */}
        <div
          className="
            absolute top-3 right-3 flex flex-col gap-2 z-20
            opacity-0 translate-x-3
            group-hover:opacity-100 group-hover:translate-x-0
            transition-all duration-300 ease-out
          "
        >
          <IconButton
            size="small"
            className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white transition-all duration-300"
          >
            <FaRegHeart size={16} />
          </IconButton>

          <IconButton
            size="small"
            className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white transition-all duration-300"
          >
            <IoIosGitCompare size={16} />
          </IconButton>

          <IconButton onClick={context.handleClickopenProductDetailsModel}
            size="small"
            className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white transition-all duration-300"
          >
            <MdOutlineZoomOutMap size={16} />
          </IconButton>
        </div>

      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="flex flex-col flex-1">

        {/* Brand */}
        <h6 className="text-[14px] uppercase">
          <Link to="/" className="hover:text-[#ff5252]">
            {product.brand}
          </Link>
        </h6>

        {/* Title */}
        <h3 className="text-[18px] font-[600] mt-1 mb-2">
          <Link to="/" className="hover:text-[#ff5252]">
            {product.title}
          </Link>
        </h3>

        {/* Rating */}
        <div className="mb-2">
          <Rating size="small" defaultValue={3} readOnly />
        </div>

        {/* Description */}
        <p className="text-[14px] text-gray-600 mb-4">
          This is a stylish and comfortable product designed with premium quality fabric and modern fit.
        </p>

        {/* Price */}
        <div className="flex items-center gap-4 mb-4">
          <span className="line-through text-gray-500 text-[14px]">
            RS {product.oldPrice}
          </span>
          <span className="text-[18px] text-[#ff5252] font-bold">
            RS {product.newPrice}
          </span>
        </div>

        {/* Bottom Buttons */}
        <div className="flex items-center gap-3 mt-auto">

          <Button
            variant="contained"
            className="!bg-[#ff5252] gap-2 !capitalize hover:!bg-[#e04848]"
          >
            <FaShoppingCart size={20}/>
            Add To Cart
          </Button>

        </div>

      </div>

    </div>
  );
}

export default ProductItemList;
