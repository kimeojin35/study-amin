import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { getPages } from "../apis";
import { PostitCard, SubjectLayout, Button } from "../components";
import { useOnClickOutside } from "../hook/useOnClickOutside";

function SubjectPage() {
  const ref = useRef();
  const [content, setContent] = useState([]);
  const { subject } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    handlePageSet();
  }, [subject]);

  const handlePageSet = async () => {
    const data = await getPages(subject);
    setContent(data);
  };

  useOnClickOutside(ref, () => {
    navigate(`/subject/${subject}`);
  });

  return (
    <SubjectLayout title={subject}>
      <div className={`relative grid w-full h-screen grid-cols-4`}>
        {content.length > 0 ? (
          content.map(({ id, title, content }, i) => (
            <PostitCard
              id={id}
              title={title}
              content={content}
              index={i}
              key={id}
            />
          ))
        ) : (
          <p className="text-gray-400">포스트가 없어요</p>
        )}
      </div>
      <Button title="포스트 작성" onClick={() => navigate("/write")} />
    </SubjectLayout>
  );
}

export default SubjectPage;
