import React from "react";
import { Arrow } from "../assets";
import { markdownToHtml } from "../hook/MarkdownToHtml";

export const Card_Contents = ({ title, top, onClick }) => {
  return (
    <div
      className="w-[264px] flex justify-between p-4 absolute min-h-32 hover:-translate-y-9 transition-all overflow-hidden rounded-2xl bg-white border border-gray-100"
      style={{
        boxShadow: "0px 0px 24px 0 rgba(0,0,0,0.08)",
        top: `${top * 16 + 8}px`,
      }}
    >
      <p className="text-lg font-medium text-gray-700">
        {markdownToHtml(title)}
      </p>
      <Arrow onClick={onClick} className="text-gray-200 cursor-pointer" />
    </div>
  );
};
