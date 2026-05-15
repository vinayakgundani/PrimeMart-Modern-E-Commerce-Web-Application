import React from "react";
import Button from "@mui/material/Button";
import { FaShoppingBag } from "react-icons/fa";

function Checkout() {
  return (
    <div className="w-full bg-[#f5f5f5] py-12">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-3 gap-10 items-start">

        {/* LEFT : BILLING DETAILS */}
        <div className="col-span-2 bg-white p-8 rounded-lg shadow-sm border border-gray-200">

          <h2 className="text-xl font-semibold mb-8">Billing Details</h2>

          <div className="grid grid-cols-2 gap-5">

            {/* FULL NAME */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252] focus:ring-1 focus:ring-[#ff5252]"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Email *
              </label>
              <input
                type="email"
                required
                placeholder="Enter email"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252] focus:ring-1 focus:ring-[#ff5252]"
              />
            </div>

            {/* STREET */}
            <div className="col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Street Address *
              </label>
              <input
                type="text"
                required
                placeholder="House number and street name"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

            {/* APARTMENT */}
            <div className="col-span-2">
              <input
                type="text"
                placeholder="Apartment, suite, unit etc (optional)"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

            {/* CITY */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                City *
              </label>
              <input
                type="text"
                required
                placeholder="City"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

            {/* STATE */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                State *
              </label>
              <input
                type="text"
                required
                placeholder="State"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

            {/* ZIP */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                ZIP Code *
              </label>
              <input
                type="text"
                required
                pattern="[0-9]{6}"
                maxLength="6"
                placeholder="ZIP Code"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                maxLength="10"
                placeholder="10 digit phone"
                className="w-full border border-gray-300 bg-white text-gray-800 p-3 rounded-md outline-none focus:border-[#ff5252]"
              />
            </div>

          </div>
        </div>


        {/* RIGHT : ORDER SUMMARY */}
       {/* RIGHT : ORDER SUMMARY */}
<div className="col-span-1 self-start">
  <div className="bg-white rounded-lg shadow-md border border-gray-200 h-[480px] flex flex-col sticky top-28">

    {/* HEADER */}
    <div className="p-6 border-b bg-white">
      <h2 className="text-xl font-semibold mb-3">Your Order</h2>

      <div className="flex justify-between text-sm font-semibold text-gray-600">
        <span>Product</span>
        <span>Subtotal</span>
      </div>
    </div>

    {/* SCROLLABLE PRODUCT LIST */}
    <div className="flex-1 overflow-y-auto px-6">

      <div className="flex items-center justify-between py-4 border-b">
        <div className="flex items-center gap-3">
          <img
            src="/Products/product10.jpg"
            alt="product"
            className="w-14 h-14 object-cover rounded"
          />
          <div>
            <p className="text-sm font-medium leading-4">
              Cotton Casual Shirt
            </p>
            <span className="text-xs text-gray-500">Qty : 1</span>
          </div>
        </div>
        <span className="font-medium text-sm">₹200</span>
      </div>

      {/* Add more products here */}

    </div>

    {/* TOTAL + CHECKOUT */}
    <div className="p-6 border-t bg-white">
      <div className="flex justify-between mb-2 text-sm">
        <span>Shipping</span>
        <span>₹50</span>
      </div>

      <div className="flex justify-between font-semibold text-lg mb-4">
        <span>Total</span>
        <span className="text-[#ff5252]">₹1550</span>
      </div>

      <Button
        variant="contained"
        startIcon={<FaShoppingBag />}
        fullWidth
        sx={{
          backgroundColor: "#ff5252",
          height: "48px",
          fontWeight: "600",
          borderRadius: "6px",
          boxShadow: "0px 4px 10px rgba(255,82,82,0.25)",
          "&:hover": {
            backgroundColor: "#e04848",
            transform: "scale(1.02)"
          }
        }}
      >
        Checkout
      </Button>
    </div>

  </div>
</div>

      </div>
    </div>
  );
}

export default Checkout;