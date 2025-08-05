import react from "react";
import { Plus } from "../assets";

export const Button = ({ onClick, title }) => {
  return (
    <button
      onClick={onClick}
      className="fixed flex p-3 transition-all bg-gray-900 rounded-full bottom-6 right-6 group h-fit"
      style={{ boxShadow: "0px 12px 10px 0 rgba(0,0,0,0.1)" }}
    >
      <Plus className="text-white transition-all group-hover:rotate-90" />
      <span className="flex items-center justify-center w-0 h-6 overflow-hidden text-white transition-all whitespace-nowrap group-hover:w-28">
        {title}
      </span>
    </button>
  );
};
