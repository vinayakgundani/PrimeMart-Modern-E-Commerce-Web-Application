import React, { useState, useContext } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import { Mycontext } from "../../App";
import { useNavigate } from "react-router-dom";


const ForgotPassword = () => {

  const context = useContext(Mycontext);
  const history = useNavigate();

  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [isConfirmPasswordShow, setIsConfirmPasswordShow] = useState(false);

  const [formfield, setformfield] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  const onchangeinput = (e) => {
    setformfield({
      ...formfield,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formfield.email === "") {
      context.OpenAlertBox("Please enter your email", "error");
      return;
    }

    if (formfield.password === "") {
      context.OpenAlertBox("Please enter new password", "error");
      return;
    }

    if (formfield.confirmPassword === "") {
      context.OpenAlertBox("Please confirm your password", "error");
      return;
    }

    if (formfield.password !== formfield.confirmPassword) {
      context.OpenAlertBox("Passwords do not match", "error");
      return;
    }

    context.OpenAlertBox("Password updated successfully", "success");

    setTimeout(() => {
      history("/signin");
    }, 1500);
  };

  return (
    <section className="section py-10 bg-[#f5f5f5]">
      <div className="container mx-auto">

        <div className="card shadow-md w-[400px] m-auto rounded-md bg-white p-8">

          <h3 className="text-center text-[18px] font-semibold text-black">
            Reset Your Password
          </h3>

          <form className="w-full mt-5" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="form-group w-full mb-5">
              <TextField
                name="email"
                type="email"
                label="Email Id"
                variant="outlined"
                className="w-full"
                onChange={onchangeinput}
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

            {/* New Password */}
            <div className="w-full mb-5">
              <TextField
                name="password"
                type={isPasswordShow ? "text" : "password"}
                label="New Password"
                variant="outlined"
                className="w-full"
                onChange={onchangeinput}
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
                      >
                        {isPasswordShow ? (
                          <IoMdEyeOff className="text-[20px]" />
                        ) : (
                          <IoMdEye className="text-[20px]" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* Confirm Password */}
            <div className="w-full mb-4">
              <TextField
                name="confirmPassword"
                type={isConfirmPasswordShow ? "text" : "password"}
                label="Confirm Password"
                variant="outlined"
                className="w-full"
                onChange={onchangeinput}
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
                        onClick={() =>
                          setIsConfirmPasswordShow(!isConfirmPasswordShow)
                        }
                      >
                        {isConfirmPasswordShow ? (
                          <IoMdEyeOff className="text-[20px]" />
                        ) : (
                          <IoMdEye className="text-[20px]" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* Submit */}
            <div className="flex items-center  mb-3">
              <Button
                type="submit"
                variant="contained"
                className="btn-org btn-lg w-full"
                sx={{
            minWidth
              : "80%",
            backgroundColor: "#ff5252",
            height: "45px",
            fontWeight: "600",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#e04848"
            }
          }}
              >
                RESET PASSWORD
              </Button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};

export default ForgotPassword;