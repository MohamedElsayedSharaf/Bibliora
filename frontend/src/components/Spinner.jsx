import React from "react";

const Spinner = ({ size = "md" }) => {
  const sizes = {
    sm: "w-8 h-8 border-2",
    md: "w-12 h-12 border-4",
    lg: "w-16 h-16 border-4",
    xl: "w-20 h-20 border-4",
  };

  return (
    <div className="flex items-center justify-center py-8">
      <div
        className={`
          ${sizes[size]}
          rounded-full
          border-slate-200
          border-t-sky-600
          border-r-blue-500
          animate-spin
          shadow-md
        `}
      />
    </div>
  );
};

export default Spinner;