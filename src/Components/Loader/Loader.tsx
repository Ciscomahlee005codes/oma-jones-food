import React from "react";
import "./Loader.css";

const Loader: React.FC = () => {
  return (
    <div className="loader-wrapper">
      <div className="loader-content">
        {/* <img className="logo-slide-left" src={CardLogo} alt="Logo" /> */}
        <div className="text-slide-right">Oma Jones Foods</div>
      </div>
    </div>
  );
};

export default Loader;
