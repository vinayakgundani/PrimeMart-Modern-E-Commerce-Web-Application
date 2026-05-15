import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

import "./styles.css";
import { useContext } from "react";
import { Mycontext } from "../../App";


const Login = () => {
  const context = useContext(Mycontext);
  const [isPasswordShow, setIsPasswordShow] = useState(false);
const [formfield,setformfield]=useState({
  email:"",
  password:""
});


const history=useNavigate();
const onchangeinput=(e)=>{
  setformfield({
    ...formfield,
    [e.target.name]:e.target.value
  })
}

const forgotpassword = (e) => {
  e.preventDefault();

  if(formfield.email === ""){
    context.OpenAlertBox("Please enter your email","error");
    return;
  }

  context.OpenAlertBox(
    "OTP has been sent to your email.",
    "success"
  );

  setTimeout(() => {
    history("/VerifyAccount");
  }, 1500);
};
  return (
    <section className="section py-10 bg-[#f5f5f5]">
      <div className="container mx-auto">

        <div className="card shadow-md w-[400px] m-auto rounded-md bg-white p-8">

          <h3 className="text-center text-[18px] font-semibold text-black">
            Login to your account
          </h3>

          <form className="w-full mt-5">

            {/* Email */}
            <div className="form-group w-full mb-5">
              <TextField
               onChange={onchangeinput}
                name="email"
                type="email"
                id="email"
                label="Email Id"
                variant="outlined"
                className="w-full"
                size="medium"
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
              name="password"
                type={isPasswordShow ? "text" : "password"}
                id="password"
                label="Password"
                variant="outlined"
                className="w-full"
                size="medium"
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

            {/* Forgot */}
            <div className="flex  mt-4 mb-3 ml-1" >
             
              <a href="" className=" link text-[14px] font-medium"  onClick={forgotpassword}> Forgot Password?</a>
               
              
            </div>

            {/* Login Button */}
            <div className="flex items-center w-full mb-4">
              <Button 
              type="Submit"
                variant="contained"
                className="btn-org btn-lg w-full"
              >
                LOGIN
              </Button>
            </div>

            {/* Register */}
            <p className="text-center text-[14px]">
              Not Registered?{" "}
              <Link
                className="link font-[600] text-primary"
                to="/signup"
              >
                Sign Up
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
              LOGIN WITH GOOGLE
            </Button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Login;