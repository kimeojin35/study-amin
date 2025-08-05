import React, { createContext, useContext, useState } from "react";

const SubjectContext = createContext();

export const SubjectProvider = ({ children }) => {
  const [subjectList, setSubjectList] = useState([]);

  const updateSubjectList = (data) => {
    setSubjectList(data);
  };

  return (
    <SubjectContext.Provider value={{ subjectList, updateSubjectList }}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubject = () => {
  const context = useContext(SubjectContext);
  if (!context) {
    throw new Error("useSubject must be used within a SubjectProvider");
  }
  return context;
};
