import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "Customer"
    });

  const submit = async (e) => {

    e.preventDefault();

    const res =
      await API.post(
        "/auth/register",
        form
      );

    if (
      res.data.message ===
      "OTP_SENT"
    ) {

      localStorage.setItem(
        "verifyEmail",
        form.email
      );

      navigate("/verify");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">

      <form
        onSubmit={submit}
        className="bg-white p-6 shadow rounded"
      >

        <input
          placeholder="Name"
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setForm({
              ...form,
              name:e.target.value
            })
          }
        />

        <input
          placeholder="Email"
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setForm({
              ...form,
              email:e.target.value
            })
          }
        />

        <input
          placeholder="Phone"
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setForm({
              ...form,
              phone:e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setForm({
              ...form,
              password:e.target.value
            })
          }
        />

        <select
          className="w-full border p-2 mb-3"
          onChange={(e)=>
            setForm({
              ...form,
              role:e.target.value
            })
          }
        >
          <option>
            Customer
          </option>
          <option>
            Chef
          </option>
        </select>

        <button
          className="w-full bg-amber-500 text-white py-2"
        >
          Register
        </button>

      </form>

    </div>
  );
};

export default Register;