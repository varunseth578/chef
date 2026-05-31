import React from "react";

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4">
        <div className="h-12 w-12 border-4 border-gray-200 border-t-amber-500 rounded-full animate-spin"></div>

        <p className="text-gray-700 font-medium">
          {text}
        </p>
      </div>
    </div>
  );
};

export default Loader;