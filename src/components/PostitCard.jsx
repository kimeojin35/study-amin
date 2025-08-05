import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const PostitCard = ({ id, title, content, index }) => {
  const navigate = useNavigate();
  const colorList = ["#FFF9C4"];
  // "#FAFAFA",  "#C8E6C9"
  // 초기 색상 & 회전값 useRef로 고정
  const color = useRef(colorList[Math.floor(Math.random() * colorList.length)]);
  const rotate = useRef(Math.floor(Math.random() * 11) - 5);

  const parentRef = useRef(null);

  // 부모 컨테이너 크기 저장
  const [bounds, setBounds] = useState({ width: 0, height: 0 });

  // 카드 크기 & 간격 설정
  const cardWidth = 208; // w-52 (52 * 4)
  const cardHeight = 224; // h-56 (56 * 4)
  const gap = 24; // 카드 간 간격

  useEffect(() => {
    const parent = document.querySelector(".grid");
    if (parent) {
      const rect = parent.getBoundingClientRect();
      setBounds({ width: rect.width, height: rect.height });
    }
  }, []);

  // 초기 위치 설정 (4열 기준 배치)
  const [position, setPosition] = useState({
    x: (index % 4) * (cardWidth + gap), // 왼쪽에서 오른쪽으로 배치
    y: Math.floor(index / 4) * (cardHeight + gap), // 위에서 아래로 배치
  });

  const [isDragging, setIsDragging] = useState(false);
  const offset = useRef({ x: 0, y: 0 });

  // 드래그 시작
  const handleMouseDown = (e) => {
    setIsDragging(true);
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  // 드래그 중 (범위 제한)
  const handleMouseMove = (e) => {
    if (!isDragging) return;

    let newX = e.clientX - offset.current.x;
    let newY = e.clientY - offset.current.y;

    // 부모 요소 범위 내에서만 이동
    newX = Math.max(0, Math.min(newX, bounds.width - cardWidth));
    newY = Math.max(0, Math.min(newY, bounds.height - cardHeight));

    setPosition({ x: newX, y: newY });
  };

  // 드래그 종료
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={parentRef}
      className="absolute flex flex-col justify-between h-56 rounded-md shadow-lg cursor-default w-52"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        rotate: `${rotate.current}deg`,
        backgroundColor: color.current,
      }}
    >
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="flex justify-end w-full gap-2 bg-black bg-opacity-[0.02] h-10 cursor-grab"
      />
      <div
        onClick={() => navigate(`${id}`)}
        className="flex flex-col w-full h-full gap-1 p-4 overflow-hidden"
      >
        <p className="text-xl font-medium line-clamp-1 overflow-ellipsis">
          {title}
        </p>
        <p className="break-words opacity-70 text-ellipsis line-clamp-5">
          {content}
        </p>
      </div>
    </div>
  );
};
