import { useState,useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate =
    useNavigate();

  const { login } =
    useContext(AuthContext);

  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");

  const submit = async(e)=>{

    e.preventDefault();

    const res =
      await API.post(
        "/auth/login",
        {
          email,
          password
        }
      );

    login(res.data);

    if(
      res.data.user.role ===
      "Chef"
    ){
      navigate("/chef");
    }else{
      navigate("/customer");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">

      <form
        onSubmit={submit}
        className="bg-white shadow p-6"
      >

        <input
          className="w-full border p-2 mb-3"
          placeholder="Email"
          onChange={(e)=>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="w-full border p-2 mb-3"
          placeholder="Password"
          onChange={(e)=>
            setPassword(e.target.value)
          }
        />

        <button
          className="bg-amber-500 text-white w-full py-2"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;