import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductListing from './Pages/ProductListing/index.jsx';
import Header from './components/Header/index.jsx'
import Home from './Pages/Home/index.jsx';
import SignIn from './Pages/Login/index.jsx'
import Footer from './components/Footer/index.jsx'
import ProductDetails from './Pages/ProductDetails/index.jsx';
import { createContext } from 'react';
import ProductZoom from './components/ProductZoom/index.jsx';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog'; import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import AccountSidebar from "./components/AccountSidebar/index.jsx";
import Slide from '@mui/material/Slide';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { GoGitCompare } from "react-icons/go";
import { FaShoppingCart } from "react-icons/fa";
import SignUp from './Pages/Register/index.jsx';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { IoClose } from "react-icons/io5";
import { FaTrash } from "react-icons/fa";
import ForgotPassword from './Pages/Forgot_Password/index.jsx';
import { useNavigate } from "react-router-dom";
import Cartpage from './Pages/Cart/index.jsx';
import Checkout from './Pages/Checkout/index.jsx';
import Verify from './Pages/Verify/index.jsx';
import MyAccount from './Pages/MyAccount/index.jsx';
import Orders from './Pages/Orders/index.jsx';


import { useState } from "react";
import {
  AiOutlineClose,
  AiOutlineHeart,
  AiFillHeart
} from "react-icons/ai";
import { FiRepeat } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs";

import MyListItems from './Pages/MyList/MyListItems.jsx';
const Mycontext = createContext();

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


const OpenAlertBox = (msg, type) => {
  if (type === "success") {
    toast.success(msg);
  } else if (type === "error") {
    toast.error(msg);
  } else {
    toast(msg);
  }
}

function App() {
  const images = [
    "/Products/product10b.jpg",
    "/Products/product10.jpg",
    "/Products/product10c.jpg",
    "/Products/product10d.jpg",
  ];

  const [selectedImg, setSelectedImg] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [Isloggedin, setIsloggedin] = useState(true);
  const [liked, setLiked] = useState(false);

  const [openProductDetailsModel, SetopenProductDetailsModel] = React.useState(false);

  const handleClickopenProductDetailsModel = () => {
    SetopenProductDetailsModel(true);
  };

  const handleCloseProductDetailsModel = () => {
    SetopenProductDetailsModel(false);
  };

  const [openCartDrawer, setOpenCartDrawer] = useState(false);

  const toggleCartDrawer = (state) => () => {
    setOpenCartDrawer(state);
  };


  const values = {
    openProductDetailsModel,
    handleClickopenProductDetailsModel,
    handleCloseProductDetailsModel,
    OpenAlertBox,
    openCartDrawer,
    setOpenCartDrawer,
    toggleCartDrawer,
    Isloggedin,
    setIsloggedin
  };

  return (
    <>
      <BrowserRouter>
        <Mycontext.Provider value={values}>
          <Header />
          <Routes>
            <Route path={"/"} exact="true" element={<Home />}></Route>
            <Route path={"/productListings"} exact="true" element={<ProductListing />}></Route>
            <Route path={"/productDetails"} exact="true" element={<ProductDetails />}></Route>
            <Route path={"/signin"} exact="true" element={<SignIn />}></Route>
            <Route path={"/signup"} exact="true" element={<SignUp />}></Route>
            <Route path={"/cart"} exact="true" element={<Cartpage />}></Route>
            <Route path={"/VerifyAccount"} exact="true" element={<Verify />}></Route>
            <Route path={"/forgotpassword"} exact="true" element={<ForgotPassword />}></Route>
            <Route path={"/checkoutpage"} exact="true" element={<Checkout />}></Route>
            <Route path="/My-Account" element={<MyAccount />}>

              <Route path="Profile" element={<AccountSidebar />} />

              <Route path="list" element={<MyListItems />} />

              <Route path="orders" element={<Orders />} />

            </Route>
          </Routes>
          <Toaster />
          <Footer />
        </Mycontext.Provider>



        <React.Fragment>

          <Dialog
            open={openProductDetailsModel}
            onClose={handleCloseProductDetailsModel}
            maxWidth="lg"
            fullWidth
          >
            <DialogContent sx={{ p: 0, position: "relative" }}>

              {/* Close */}
              <button
                onClick={handleCloseProductDetailsModel}
                className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-gray-100 z-10"
              >
                <AiOutlineClose size={18} />
              </button>

              <div className="flex w-full">

                {/* ================= LEFT SIDE ================= */}
                <div className="w-1/2 flex p-6 gap-4">

                  {/* Thumbnails */}
                  <div className="flex flex-col gap-3">
                    {images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        onClick={() => setSelectedImg(img)}
                        className={`w-20 h-24 object-cover cursor-pointer rounded-md border 
              ${selectedImg === img ? "border-red-500" : "border-gray-200"}`}
                      />
                    ))}
                  </div>

                  {/* ✅ Main Image using ProductZoom (ONLY CHANGE DONE HERE) */}
                  <div className="flex-1 h-[520px] border rounded-lg overflow-hidden shadow-sm bg-white">
                    <ProductZoom image={selectedImg} />
                  </div>

                </div>

                {/* ================= RIGHT SIDE ================= */}
                <div className="w-1/2 px-6 py-8">

                  <h2 className="text-2xl font-semibold leading-snug mb-3">
                    Siril Poly Silk White & Beige Color Saree With Blouse Piece
                  </h2>

                  <p className="text-gray-600 mb-2">
                    Brand: <span className="font-medium">House of Chikankari</span>
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    {[...Array(4)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-500">(5 Reviews)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="line-through text-gray-400">$58.00</span>
                    <span className="text-red-500 text-2xl font-bold">$48.00</span>
                    <span className="text-green-600 font-medium">
                      Available In Stock: 147 Items
                    </span>
                  </div>

                  <p className="text-gray-600 mb-5">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>

                  {/* Size */}
                  <div className="mb-5">
                    <p className="font-medium mb-2">Size:</p>
                    <div className="flex gap-3">
                      {["S", "M", "L", "XL"].map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-5 py-2 rounded-md border transition
                ${selectedSize === size
                              ? "bg-red-500 text-white border-red-500"
                              : "hover:border-red-500"}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mb-4">
                    Free Shipping (Est. Delivery Time 2-3 Days)
                  </p>

                  {/* Quantity + Cart */}
                  <div className="flex gap-4 items-center mb-6">

                    <div className="flex items-center border rounded-md">
                      <button
                        onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-5">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>

                    <Button
                      variant="contained"
                      className="!bg-[#ff5252] gap-2 !capitalize hover:!bg-[#e04848] !h-[45px]"
                    >
                      <FaShoppingCart size={20} />
                      Add To Cart
                    </Button>
                  </div>

                  {/* Wishlist + Compare */}
                  <div className="flex gap-8 text-gray-600 text-sm">
                    <div className="flex items-center gap-6 mt-4">

                      <Button
                        onClick={() => setLiked(!liked)}
                        disableRipple
                        variant="outlined"
                        startIcon={
                          liked ? (
                            <FavoriteIcon sx={{ color: "#ff5252" }} />
                          ) : (
                            <FavoriteBorderIcon sx={{ color: "#ff5252" }} />
                          )
                        }
                        sx={{
                          textTransform: "none",
                          borderRadius: "6px",
                          borderColor: liked ? "#ff5252" : "#d1d5db",
                          color: "#555",
                          padding: "8px 18px",
                          fontWeight: 500,
                          "&:hover": {
                            borderColor: "#ff5252",
                            backgroundColor: "rgba(255,82,82,0.08)",
                          },
                        }}
                      >
                        Add to Wishlist
                      </Button>

                      <Button
                        disableRipple
                        variant="outlined"
                        startIcon={<GoGitCompare size={18} color="#ff5252" />}
                        sx={{
                          textTransform: "none",
                          borderRadius: "6px",
                          borderColor: "#d1d5db",
                          color: "#555",
                          padding: "8px 18px",
                          fontWeight: 500,
                          "&:hover": {
                            borderColor: "#ff5252",
                            backgroundColor: "rgba(255,82,82,0.08)",
                          },
                        }}
                      >
                        Compare
                      </Button>

                    </div>
                  </div>

                </div>
              </div>

            </DialogContent>
          </Dialog>
          <Drawer
            anchor="right"
            open={openCartDrawer}
            onClose={toggleCartDrawer(false)}
          >
            <div className="w-[380px] h-full flex flex-col bg-white">

              {/* ===== HEADER ===== */}
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-lg font-semibold">
                  Shopping Cart (1)
                </h2>

                <IconButton onClick={toggleCartDrawer(false)}>
                  <IoClose size={22} />
                </IconButton>
              </div>


              {/* ===== SCROLLABLE PRODUCT AREA ===== */}
              <div className="flex-1 overflow-y-auto px-4 py-3  review-scroll">

                {/* ITEM */}
                <div className="flex gap-4 border-b pb-4 mb-4">

                  <div className="border overflow-hidden p-2 rounded-md group">
                    <img
                      src="./Products/product10.jpg"
                      alt="product"
                      className="w-[70px] h-[70px] object-cover group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[14px] font-medium leading-5">
                      <Link to="/products/7890" className="hover:text-red-500 transition ">
                        Mens Cotton Casual Short Sleeve T-Shirts
                      </Link>
                    </h4>

                    <p className="text-[13px] text-gray-600 mt-1">
                      1 × <span className="text-red-500 font-semibold">$86.00</span>
                    </p>
                  </div>

                  <FaTrash className="cursor-pointer text-gray-400 hover:text-red-500 mt-1" />
                </div>

                <div className="flex gap-4 border-b pb-4 mb-4">

                  <div className="border overflow-hidden p-2 rounded-md group">
                    <img
                      src="./Products/product10.jpg"
                      alt="product"
                      className="w-[70px] h-[70px] object-cover group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[14px] font-medium leading-5">
                      <Link to="/products/7890" className="hover:text-red-500 transition ">
                        Mens Cotton Casual Short Sleeve T-Shirts
                      </Link>
                    </h4>

                    <p className="text-[13px] text-gray-600 mt-1">
                      1 × <span className="text-red-500 font-semibold">$86.00</span>
                    </p>
                  </div>

                  <FaTrash className="cursor-pointer text-gray-400 hover:text-red-500 mt-1" />
                </div>

                <div className="flex gap-4 border-b pb-4 mb-4">

                  <div className="border overflow-hidden p-2 rounded-md group">
                    <img
                      src="./Products/product10.jpg"
                      alt="product"
                      className="w-[70px] h-[70px] object-cover group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[14px] font-medium leading-5">
                      <Link to="/products/7890" className="hover:text-red-500 transition ">
                        Mens Cotton Casual Short Sleeve T-Shirts
                      </Link>
                    </h4>

                    <p className="text-[13px] text-gray-600 mt-1">
                      1 × <span className="text-red-500 font-semibold">$86.00</span>
                    </p>
                  </div>

                  <FaTrash className="cursor-pointer text-gray-400 hover:text-red-500 mt-1" />
                </div>

                <div className="flex gap-4 border-b pb-4 mb-4">

                  <div className="border overflow-hidden p-2 rounded-md group">
                    <img
                      src="./Products/product10.jpg"
                      alt="product"
                      className="w-[70px] h-[70px] object-cover group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[14px] font-medium leading-5">
                      <Link to="/products/7890" className="hover:text-red-500 transition ">
                        Mens Cotton Casual Short Sleeve T-Shirts
                      </Link>
                    </h4>

                    <p className="text-[13px] text-gray-600 mt-1">
                      1 × <span className="text-red-500 font-semibold">$86.00</span>
                    </p>
                  </div>

                  <FaTrash className="cursor-pointer text-gray-400 hover:text-red-500 mt-1" />
                </div>


                {/* DUPLICATE ITEMS EXAMPLE */}
                <div className="flex gap-4 border-b pb-4 mb-4">

                  <div className="border overflow-hidden p-2 rounded-md group">
                    <img
                      src="./Products/product10.jpg"
                      alt="product"
                      className="w-[70px] h-[70px] object-cover group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[14px] font-medium leading-5">
                      <Link to="/products/7890" className="hover:text-red-500 transition ">
                        Mens Cotton Casual Short Sleeve T-Shirts
                      </Link>
                    </h4>

                    <p className="text-[13px] text-gray-600 mt-1">
                      1 × <span className="text-red-500 font-semibold">$86.00</span>
                    </p>
                  </div>

                  <FaTrash className="cursor-pointer text-gray-400 hover:text-red-500 mt-1" />
                </div>
              </div>


              {/* ===== FIXED BOTTOM SUMMARY ===== */}
              <div className="border-t p-4 bg-white">

                <div className="flex justify-between text-[14px] mb-2">
                  <span>1 Item</span>
                  <span>$86.00</span>
                </div>

                <div className="flex justify-between text-[14px] mb-2">
                  <span>Shipping</span>
                  <span>$7.00</span>
                </div>

                <div className="flex justify-between font-semibold text-[15px] mb-4">
                  <span>Total</span>
                  <span>$93.00</span>
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3">

                  <Button
                    onClick={toggleCartDrawer(false)}
                    component={Link}
                    to="/cart"
                    variant="contained"
                    fullWidth
                    sx={{ backgroundColor: "black" }}
                  >
                    VIEW CART
                  </Button>

                  <Button
                    component={Link}
                    to="/checkoutpage"
                    onClick={toggleCartDrawer(false)}
                    variant="contained"
                    fullWidth
                    sx={{ backgroundColor: "#ff5252" }}
                  >
                    CHECKOUT
                  </Button>

                </div>

              </div>

            </div>
          </Drawer>
        </React.Fragment>
      </BrowserRouter>


    </>
  )
}

export default App
export { Mycontext };