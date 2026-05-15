import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

import "./styles.css";

const Signup = () => {
  const [isPasswordShow, setIsPasswordShow] = useState(false);

  return (
    <section className="section py-16 bg-[#f5f5f5] ">
      <div className="container mx-auto">

        <div className="card shadow-md w-[400px] m-auto rounded-md bg-white p-8">

          <h3 className="text-center text-[18px] font-semibold text-black">
            Create New Account
          </h3>

          <form className="w-full mt-5">


            <div className="form-group w-full mb-5">
              <TextField
                type="text"
                id="name"
                label="Full Name"
                variant="outlined"
                className="w-full"
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-focused fieldset": {
                      borderColor: "#ff5252",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#ff5252",
                  },
                }}
              />
            </div>

            {/* Email */}
            <div className="form-group w-full mb-5">
              <TextField
                type="email"
                id="email"
                label="Email Id"
                variant="outlined"
                className="w-full"
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-focused fieldset": {
                      borderColor: "#ff5252",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#ff5252",
                  },
                }}
              />
            </div>

            {/* Password */}
            <div className="w-full mb-4">
              <TextField
                type={isPasswordShow ? "text" : "password"}
                id="password"
                label="Password"
                variant="outlined"
                className="w-full"
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-focused fieldset": {
                      borderColor: "#ff5252",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#ff5252",
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setIsPasswordShow(!isPasswordShow)}
                        edge="end"
                      >
                        {isPasswordShow ? (
                          <IoMdEyeOff className="text-[20px] opacity-70" />
                        ) : (
                          <IoMdEye className="text-[20px] opacity-70" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>



            {/* Login Button */}
            <div className="flex items-center w-full mb-4">
              <Button
                variant="contained"
                className="btn-org btn-lg w-full"
              >
                SIGN UP
              </Button>
            </div>

            {/* Register */}
            <p className="text-center text-[14px]">
              Already have an account?{" "}
              <Link
                className="link font-[600] text-primary"
                to="/signin"
              >
                Sign In
              </Link>
            </p>

            {/* Social Text */}
            <p className="text-center font-[500] mt-5 mb-2">
              Or continue with social account
            </p>

            {/* Google Button */}
            <Button
              variant="outlined"
              className="flex gap-3 w-full !bg-[#f1f1f1] btn-lg !text-black !mt-5"
              sx={{
                borderColor: "#6f6c6c",
                "&:hover": {
                  borderColor: "#6c6b6b",
                  backgroundColor: "#eaeaea",
                },
              }}
            >
              <FcGoogle className="text-[20px]" />
              SignUp WITH GOOGLE
            </Button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Signup;