import React from "react";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";

import Button from "@mui/material/Button";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";
import { MdOutlineZoomOutMap } from "react-icons/md";
import IconButton from "@mui/material/IconButton";
import { Mycontext } from "../../App.jsx";

function ProductItem({ product }) {

    const context= React.useContext(Mycontext);
    return (
        <div className="ProductItem h-[430px] rounded-xl overflow-hidden  border border-[rgba(0,0,0,0.1)] flex flex-col hover:shadow-lg transition-shadow duration-300 bg-white">

            {/* Image */}
            <div className="imgWrapper  w-full relative group">
                <Link>
                    <div className=" h-[250px] overflow-hidden   !rounded-md">
                        <img
                            className="w-full h-full object-cover"
                            src={`../Products/${product.img}`}
                            alt={product.title}
                        />
                        <img
                            className="w-full h-full object-cover opacity-0 group-hover:opacity-100 absolute top-0 left-0 transition-opacity duration-1000"
                            src={`../Products/${product.img2}`}
                            alt={product.title}
                        />
                    </div>
                </Link>



                {/* Discount Badge */}
                <span className="absolute top-2 left-3 z-10 bg-[#ff5252] text-white text-[12px] px-3 py-1 rounded-full font-[600]">
                    10%
                </span>

                <div
                    className="
    actions absolute top-2 right-2 flex flex-col gap-2 z-10
    opacity-0 translate-x-3
    group-hover:opacity-100 group-hover:translate-x-0
    transition-all duration-300 ease-out
  "
                >


                    <IconButton
                        className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white"
                        size="small"
                    >
                        <FaRegHeart className="text-gray text-[16px]" />
                    </IconButton>

                    <IconButton
                        className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white"
                        size="small"
                    >
                        <IoIosGitCompare className="text-gray text-[18px]" />
                    </IconButton>

                    <IconButton onClick={context.handleClickopenProductDetailsModel}
                        className="!bg-white !shadow-md hover:!bg-[#ff5252] hover:!text-white"
                        size="small"
                    >
                        <MdOutlineZoomOutMap className="text-gray text-[18px]" />
                    </IconButton>

                </div>


            </div>


            {/* Info */}
            <div className="info p-3 bg-[#f1f1f1] flex flex-col flex-1">

                {/* Brand */}
                <h6 className="text-[14px] uppercase">
                    <Link to="/" className="text-black no-underline hover:text-[#ff5252]">
                        {product.brand}
                    </Link>
                </h6>

                {/* Title (FIXED height using line clamp) */}
                <h3 className="text-[15px] text-[rgba(0,0,0,0.9)] font-[500] mt-1 mb-1 line-clamp-2">
                    <Link to="/" className="link no-underline">
                        {product.title}
                    </Link>
                </h3>

                {/* Rating */}
                <Rating size="small" defaultValue={2} readOnly />

                {/* Price (push to bottom) */}
                <div className="mt-auto flex items-center gap-4 pt-2">
                    <span className="line-through text-gray-500 text-[14px]">
                        RS {product.oldPrice}
                    </span>
                    <span className="text-[15px] text-[#ff5252] font-bold">
                        RS {product.newPrice}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ProductItem;
