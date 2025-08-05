import React, { useState } from "react";
import { Arrow } from "../assets";
import { useNavigate } from "react-router-dom";
import { addSubject } from "../apis";

function AddSubjectPage() {
  const [input, setInput] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const addSubjectHandler = () => {
    if (!input.trim()) {
      alert("카테고리 이름을 입력해주세요.");
      return;
    }
    addSubject(input, description);
    alert("과목이 추가되었습니다!");
    setInput("");
    setDescription("");
    navigate(-1);
  };

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col justify-between w-full h-screen max-w-6xl gap-10 p-4">
        <div className="w-full p-2 cursor-pointer">
          <Arrow onClick={() => navigate(-1)} rotate="left" />
        </div>
        <div className="flex flex-col w-full h-full max-w-xl">
          <div className="flex flex-col w-full gap-2 p-4">
            <p>카테고리 이름</p>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-3 py-2 border border-gray-100 rounded-lg bg-gray-50"
              placeholder="카테고리 이름"
            />
          </div>
          <div className="flex flex-col w-full gap-2 p-4">
            <p>카테고리 설명</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-20 px-3 py-2 border border-gray-100 rounded-lg bg-gray-50"
              placeholder="카테고리 설명"
            />
          </div>
        </div>
        <button
          onClick={addSubjectHandler}
          className="w-full p-3 text-white bg-black rounded-md"
        >
          추가
        </button>
      </div>
    </div>
  );
}

export default AddSubjectPage;
