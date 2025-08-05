import React from "react";
import { Header } from "./Header";

export const SubjectLayout = ({ title, children }) => {
  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col w-full max-w-6xl gap-4 px-8 pt-24">
        <header className="mb-4 text-2xl font-bold">{title}</header>
        <Header />
        <main className="flex flex-wrap w-full">{children}</main>
      </div>
    </div>
  );
};
