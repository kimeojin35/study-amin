import React from "react";
import { Card_Contents } from "./Card_Contents";
import { Plus } from "../assets";
import { useNavigate } from "react-router-dom";

export const Card = ({ count, title, description, document = [] }) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col cursor-default justify-end items-start w-[280px] rounded-[26px] bg-gray-100">
      <div className="relative flex flex-col items-start w-full p-2 h-14">
        {document.map(({ title: postTitle, id }, index, arr) => (
          <Card_Contents
            onClick={() => navigate(`/subject/${title}/${id}`)}
            key={index}
            title={postTitle}
            top={index}
          />
        ))}
      </div>
      <div
        onClick={() => navigate(`/subject/${title}`)}
        className="flex group bg-cardBg justify-end w-[280px] h-[120px] relative p-5"
      >
        <div className="flex flex-col justify-between w-full h-full">
          <div className="px-1.5 py-0.5 bg-white border border-gray-200 text-gray-400 font-medium text-xs w-fit rounded-md">
            {count || 0}개 문서
          </div>
          <div className="flex flex-col justify-start w-full">
            <p className="text-xl font-semibold text-black">{title}</p>
            <p className="text-sm font-medium text-gray-400">{description}</p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate("/write");
          }}
          className="flex transition-all group-hover:opacity-100 opacity-0 flex-none group gap-2.5 h-fit p-[7px] rounded-full bg-gray-900"
          style={{ boxShadow: "0px 12px 10px 0 rgba(0,0,0,0.1)" }}
        >
          <Plus className="text-white transition-all group-hover:rotate-90" />
        </button>
      </div>
    </div>
  );
};
