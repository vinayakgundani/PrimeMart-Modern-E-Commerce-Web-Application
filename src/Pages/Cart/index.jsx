import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import React from "react";
import { VscTriangleDown, VscTriangleUp } from "react-icons/vsc";
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { FaBagShopping } from "react-icons/fa6";

function cartpage() {

  const [sizeanchorEl, setsizeAnchorEl] = React.useState(null);
  const [selectedSize, setSelectedSize] = React.useState("S");

  const [qty, setQty] = React.useState(1);

  const opensize = Boolean(sizeanchorEl);

  const handleClicksize = (event) => {
    setsizeAnchorEl(event.currentTarget);
  };

  const handleClosesize = () => {
    setsizeAnchorEl(null);
  };

  const increaseQty = () => {
    setQty(qty + 1);
  };

  const decreaseQty = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  return (
    <section className="section py-10">
      <div className="container flex w-[70%] max-w-[70%] flex gap-5">
        <div className="leftpart w-[70%]">
          <div className="shadow-lg rounded-md bg-white">
            <div className="py-2 px-3 border-b border-[rgba(0,0,0,1)]">
              <h2>Your Cart</h2>
              <p className="mt-0 mb-5">
                There are <span className="font-bold text-red-500">2</span> items in your cart.
              </p>
            </div>

            {/* Item 1 */}
            <div className="cartitem w-full p-3 flex mb-4 items-center gap-4 pb-5 border-b border-[rgba(0,0,0,0.1)]">

              <div className="img w-[15%] rounded-md overflow-hidden">
                <Link to="/product/1" className="group block">
                  <img
                    src="/Products/product2.jpg"
                    alt="Product"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </Link>
              </div>

              <div className="info w-[85%] relative">

                <IoCloseSharp className="cursor-pointer absolute top-0 right-2 text-[22px] link transition-all" />

                <span className="text-[13px] text-gray-500">Sangria</span>

                <h3 className="text-[15px] font-[500] leading-5">
                  <Link to="/product/1" className="link hover:text-red-500 transition">
                    A-Line Kurti With Sharara & Dupatta
                  </Link>
                </h3>

                <Rating value={5} readOnly size="small" />

                <div className="flex items-center gap-4 mt-2">

                  {/* Size Menu */}
                  <div className="relative">
                    <span
                      className="flex items-center justify-center bg-[#f1f1f1] text-gray-500 text-[12px] font-[600] px-2 py-1 rounded cursor-pointer"
                      onClick={handleClicksize}
                    >
                      Size: {selectedSize}
                      <VscTriangleDown size={12} className="ml-1 text-[10px]" />
                    </span>

                    <Menu
                      id="size-menu"
                      anchorEl={sizeanchorEl}
                      open={opensize}
                      onClose={handleClosesize}
                      slotProps={{
                        list: {
                          'aria-labelledby': 'basic-button',
                        },
                      }}
                    >
                      <MenuItem onClick={() => { setSelectedSize("S"); handleClosesize(); }}>S</MenuItem>
                      <MenuItem onClick={() => { setSelectedSize("M"); handleClosesize(); }}>M</MenuItem>
                      <MenuItem onClick={() => { setSelectedSize("L"); handleClosesize(); }}>L</MenuItem>
                      <MenuItem onClick={() => { setSelectedSize("XL"); handleClosesize(); }}>XL</MenuItem>
                      <MenuItem onClick={() => { setSelectedSize("XXL"); handleClosesize(); }}>XXL</MenuItem>
                    </Menu>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center bg-[#f1f1f1] text-gray-700 text-[11px] font-[600] px-2 py-1 rounded gap-2">

                    <span>Qty: {qty}</span>

                    <div className="flex flex-col">

                      <VscTriangleUp
                        className="cursor-pointer text-[10px]"
                        onClick={increaseQty}
                      />

                      <VscTriangleDown
                        className="cursor-pointer text-[10px]"
                        onClick={decreaseQty}
                      />

                    </div>

                  </div>

                </div>

                <div className="flex items-center gap-3 mt-2">

                  <span className="oldPrice line-through text-gray-500 text-[14px] font-[500]">
                    $128.00
                  </span>

                  <span className="price text-primary text-[14px] font-[600]">
                    $58.00
                  </span>

                  <span className="text-green-600 text-[14px] font-[600]">
                    55% OFF
                  </span>

                </div>

              </div>

            </div>

          </div>
        </div>

        <div className="rightpart w-[30%]">
          <div className="shadow-lg rounded-md bg-white">
            <div className="py-2 px-3 border-b h-[84.8px] border-[rgba(0,0,0,1)]">
              <h3>Cart Totals</h3>
            </div>

            <div className="cartitem w-full p-3 flex flex-col mb-4 items-center gap-4 pb-5 border-b border-[rgba(0,0,0,0.1)]">

              <p className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[500]">Sub Total</span>
                <span className="font-bold text-red-500">$228.00</span>
              </p>

              <p className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[500]">Shipping</span>
                <span>Free</span>
              </p>

              <p className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[500]">Estimate For</span>
                <span>United Kingdom</span>
              </p>

              <p className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[500]">Grand Total</span>
                <span className="font-bold text-red-500">$2288.00</span>
              </p>

              <Button
                variant="contained"
                className="flex gap-2 items-center justify-center"
                fullWidth
                sx={{ backgroundColor: "#ff5252" }}
              >
                <FaBagShopping /> CHECKOUT
              </Button>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default cartpage;