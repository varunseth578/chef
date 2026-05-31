import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {

  const [otp,setOtp] =
    useState("");

  const navigate =
    useNavigate();

  const verify = async () => {

    const email =
      localStorage.getItem(
        "verifyEmail"
      );

    const res =
      await API.post(
        "/auth/verify-otp",
        {
          email,
          otp
        }
      );

    if (
      res.data.message ===
      "SUCCESS"
    ) {
      navigate("/login");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">

      <input
        className="border p-2 w-full"
        placeholder="OTP"
        value={otp}
        onChange={(e)=>
          setOtp(e.target.value)
        }
      />

      <button
        onClick={verify}
        className="bg-green-500 text-white px-4 py-2 mt-3"
      >
        Verify
      </button>

    </div>
  );
};

export default VerifyOTP;