import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Logo, Search, User } from "../assets";
import { getSubjectList } from "../apis";

export const Header = () => {
  const [nav, setNav] = useState([]);
  const [scrollDirection, setScrollDirection] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    handleListSet();
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && scrollDirection !== "down") {
        setScrollDirection("down");
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY && scrollDirection !== "up") {
        setScrollDirection("up");
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY, scrollDirection]);

  const handleListSet = async () => {
    const data = await getSubjectList();
    setNav(data);
  };

  const navigate = useNavigate();
  const { subject } = useParams();
  const activeIndex = nav.findIndex(({ name }) => name === subject);

  return (
    <header
      className={`fixed z-1 flex justify-center w-full -translate-x-1/2 top-0 left-1/2 transition-all bg-top from-white to-transperent ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between w-full max-w-6xl px-8 pt-2 rounded-full">
        <Logo
          onClick={() => navigate("/")}
          className="text-black cursor-pointer"
        />
        <nav className="relative flex max-w-full p-1 overflow-x-auto border border-gray-100 rounded-full w-fit bg-gray-50">
          {nav.map(({ name }) => (
            <Link
              key={name}
              to={`/subject/${name}`}
              className={`flex items-center z-10 transition-all justify-center w-20 whitespace-nowrap px-4 py-2 ${
                name === subject ? "text-white" : "text-black"
              }`}
            >
              {name}
            </Link>
          ))}
          {activeIndex !== -1 && (
            <div
              className="absolute w-20 h-10 transition-all bg-black rounded-full"
              style={{ left: `${activeIndex * 80 + 4}px`, top: "4px" }}
            />
          )}
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 border border-gray-100 rounded-full cursor-pointer bg-gray-50">
            <Search className="text-gray-600" />
          </div>
          <div className="flex items-center justify-center w-8 h-8 cursor-pointer">
            <User className="text-black" />
          </div>
        </div>
      </div>
    </header>
  );
};
