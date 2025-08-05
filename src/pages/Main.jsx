import React, { useEffect, useState } from "react";
import { Button, Card, Header } from "../components";
import { useNavigate } from "react-router-dom";
import { Plus } from "../assets";
import { getSubjectList } from "../apis";

function Main() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchSubjects = async () => {
      const data = await getSubjectList();
      setSubjects(data);
    };
    fetchSubjects();
  }, []);

  return (
    <div className="flex justify-center pt-16">
      <Header />
      <div className="flex flex-wrap w-full max-w-5xl gap-8 px-6 py-10">
        {subjects.map(({ name, description, pageCount, recentPages }) => (
          <Card
            count={pageCount}
            key={name}
            description={description}
            title={name}
            document={recentPages || []}
          />
        ))}
      </div>
      <Button title="카테고리 추가" onClick={() => navigate("/addsubject")} />
    </div>
  );
}

export default Main;
