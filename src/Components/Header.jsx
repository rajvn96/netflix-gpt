import React from "react";
import { logo } from "../Utils/constants";

const Header = () => {
  return (
    <div className="absolute bg-gradient-to-b from-black z-10">
      <img className="w-47 ml-30 mt-2" src={logo} alt="logo"></img>
    </div>
  );
};

export default Header;
