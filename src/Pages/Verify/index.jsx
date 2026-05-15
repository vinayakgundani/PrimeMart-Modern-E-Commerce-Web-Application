import React, { useState, useRef, useContext, useEffect } from "react";
import Button from "@mui/material/Button";
import { Mycontext } from "../../App";
import { useNavigate } from "react-router-dom";
function Verify() {
const navigate = useNavigate();
  const context = useContext(Mycontext);

  const [otp, setOtp] = useState(["","","","","",""]);
  const inputs = useRef([]);

  // Autofocus first input
  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    if (element.value !== "" && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {

    const enteredOtp = otp.join("");

    if (enteredOtp.length < 6) {
      context.OpenAlertBox("Please enter the 6 digit OTP", "error");
      return;
    }

    context.OpenAlertBox("OTP verified successfully", "success");

    // redirect to forgot password page
    setTimeout(() => {
      navigate("/forgotpassword");   // change route if needed
    }, 1200);
  };

  return (
    <section className="flex items-center justify-center min-h-[75vh] bg-[#f5f5f5]">

      <div className="bg-white shadow-md rounded-xl p-8 w-[420px] text-center">

        {/* Verification Image */}
        <img
          src="./Verify_img/shield.png"
          alt="verification"
          className="w-[85px] mx-auto mb-4 drop-shadow-sm"
        />

        {/* Title */}
        <h2 className="text-[22px] font-semibold text-gray-800 mb-2">
          Verify Your Account
        </h2>

        {/* Subtitle */}
        <p className="text-gray-500 text-[14px] mb-6">
          Enter the 6-digit verification code sent to your email
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-7">

          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={data}
              ref={(el) => (inputs.current[index] = el)}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-[52px] h-[55px] border border-gray-300 rounded-md text-center text-lg font-medium focus:outline-none focus:border-[#ff5252] focus:ring-1 focus:ring-[#ff5252] transition"
            />
          ))}

        </div>

        {/* Verify Button */}
        <Button
          variant="contained"
          
          onClick={handleVerify}
          sx={{
            minWidth
              : "90%",
            backgroundColor: "#ff5252",
            height: "45px",
            fontWeight: "600",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#e04848"
            }
          }}
        >
          VERIFY OTP
        </Button>

        {/* Resend */}
        <p className="text-[14px] text-gray-500 mt-5">
          Didn't receive the code?{" "}
          <span className="text-[#ff5252] font-medium cursor-pointer hover:underline">
            Resend
          </span>
        </p>

      </div>

    </section>
  );
}

export default Verify;