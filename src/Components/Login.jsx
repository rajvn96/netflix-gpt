import React, { useState } from "react";
import { login_bg } from "../Utils/constants";
import Header from "./Header";

const Login = () => {
  const [toggle, setToggle] = useState(true);

  const toggleSign = () => {
    setToggle(!toggle);
  };

  return (
    <div className="relative w-screen h-screen">
      <Header />
      <img
        src={login_bg}
        className="absolute inset-0 w-full h-full object-cover -z-10 brightness-50"
        alt="background"
      />
      <form className="w-4/12 p-20 pb-40 absolute top-1/8 left-1/2 -translate-x-1/2 bg-black/70 rounded-lg">
        <h1 className="text-white font-bold text-4xl pb-8">
          {toggle ? "Sign In" : "Sign Up"}
        </h1>
        {!toggle && (
          <input
            type="text"
            placeholder="Name"
            className="mx-auto right-0 left-0 mb-3 p-3 w-full border bg-transparent text-white rounded-sm"
          ></input>
        )}
        <input
          type="text"
          placeholder="Email or Mobile number"
          className="mx-auto right-0 left-0 mb-3 p-3 w-full border bg-transparent text-white rounded-sm"
        />
        <input
          type="password"
          placeholder="Password"
          className="mx-auto right-0 left-0 mb-6 p-3 w-full bg-transparent border text-white rounded-sm"
        />
        <button className="mx-auto right-0 left-0 w-full p-3 cursor-pointer bg-red-600 text-white font-bold rounded-sm">
          {toggle ? "Sign In" : "Sign Up"}
        </button>
        <p className="mt-10 text-white cursor-pointer" onClick={toggleSign}>
          {toggle
            ? "New to Netflix? Sign Up Now"
            : "Already an user? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
