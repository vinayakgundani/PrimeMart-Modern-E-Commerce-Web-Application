import React, { useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { IoMdHeartEmpty } from "react-icons/io";
import { MdOutlineShoppingBag } from "react-icons/md";
import { IoLogOutOutline } from "react-icons/io5";
import { FaCloudUploadAlt } from "react-icons/fa";
import Button from "@mui/material/Button";
import { Outlet, useNavigate } from "react-router-dom";

function MyAccount() {

  const navigate = useNavigate();

  const [profileImg, setProfileImg] = useState(
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh9zt6SEFH7r9AQ3GeOyGbOFPUmO74dLR1xw&s"
  );

  const [active, setActive] = useState("profile");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImg(URL.createObjectURL(file));
    }
  };

  return (
    <section className="py-10 w-full">

      <div className="container flex gap-5">

        {/* LEFT SIDEBAR */}
        <div className="col1 w-[20%] sticky top-[20px] h-fit">

          {/* PROFILE CARD */}
          <div className="card bg-white shadow-md rounded-t-md p-5">

            <div className="flex flex-col items-center">

              <div className="w-[110px] h-[110px] rounded-full overflow-hidden mb-4 relative group">

                <img
                  src={profileImg}
                  className="w-full h-full object-cover"
                  alt=""
                />

                <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.7)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">

                  <FaCloudUploadAlt className="text-white text-[25px]" />

                  <input
                    type="file"
                    onChange={handleImage}
                    className="absolute w-full h-full opacity-0 cursor-pointer"
                  />

                </div>

              </div>

              <h3 className="text-[16px] font-[600]">
                Vinayak Gundani
              </h3>

              <h6 className="text-[13px] text-gray-500">
                vinayakgundani18@gmail.com
              </h6>

            </div>

          </div>


          {/* MENU CARD */}
          <div className="card bg-gray-100 shadow-md rounded-b-md p-5">

            <ul className="list-none mt-2">

              <li className="w-full">
                <Button
                  onClick={() => {
                    setActive("profile");
                    navigate("/My-Account/Profile");
                  }}
                  className="!w-full !justify-start !text-left !capitalize !text-black !flex !gap-2"
                >
                  <FaRegUser className={`${active === "profile" ? "text-red-500" : ""}`} />
                  My Profile
                </Button>
              </li>


              <li className="w-full">
                <Button
                  onClick={() => {
                    setActive("list");
                    navigate("/My-Account/list");
                  }}
                  className="!w-full !justify-start !text-left !capitalize !text-black !flex !gap-2"
                >
                  <IoMdHeartEmpty className={`${active === "list" ? "text-red-500" : ""}`} />
                  My List
                </Button>
              </li>


              <li className="w-full">
                <Button
                  onClick={() => {
                    setActive("orders");
                    navigate("/My-Account/orders");
                  }}
                  className="!w-full !justify-start !text-left !capitalize !text-black !flex !gap-2"
                >
                  <MdOutlineShoppingBag className={`${active === "orders" ? "text-red-500" : ""}`} />
                  My Orders
                </Button>
              </li>


              <li className="w-full">
                <Button
                  onClick={() => setActive("logout")}
                  className="!w-full !justify-start !text-left !capitalize !text-black !flex !gap-2"
                >
                  <IoLogOutOutline />
                  Logout
                </Button>
              </li>

            </ul>

          </div>

        </div>


        {/* RIGHT CONTENT */}
        <div className="col2 w-[80%]">

          <Outlet />

        </div>

      </div>

    </section>
  );
}

export default MyAccount;