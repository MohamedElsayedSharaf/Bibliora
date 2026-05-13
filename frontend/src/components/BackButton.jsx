import React from "react";
import { BsArrowLeft } from "react-icons/bs";
import { Link } from "react-router-dom";

const BackButton = ({ destination = "/", label = "Back" }) => {
  return (
    <Link
      to={destination}
      className="
        inline-flex items-center gap-2
        px-4 py-2.5
        bg-white text-slate-700
        border border-slate-300
        rounded-xl
        shadow-sm
        hover:bg-slate-50
        hover:shadow-md
        hover:-translate-y-0.5
        active:translate-y-0
        active:shadow-sm
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2
      "
    >
      <BsArrowLeft className="text-lg" />
      <span className="font-medium text-sm sm:text-base">{label}</span>
    </Link>
  );
};

export default BackButton;