import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPostById } from "../apis"; // API 호출 함수
import { Arrow } from "../assets";

function PostPage() {
  const [post, setPost] = useState(null);
  const { subject, id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      const data = await getPostById(id);
      setPost(data);
    };
    if (id) {
      fetchPost();
    }
  }, [id]);
  if (!post)
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen gap-2">
        <svg
          class="mr-3 -ml-1 size-5 animate-spin text-black"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Loading...
      </div>
    );

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      <div className="flex flex-col items-center w-full bg-gray-100 gap-28">
        <div className="flex justify-center w-full bg-black bg-opacity-5">
          <button
            onClick={() => navigate(`/subject/${subject}`)}
            className="w-full max-w-3xl py-3"
          >
            <Arrow rotate="left" className="opacity-40" />
          </button>
        </div>
        <div className="flex flex-col justify-end w-full max-w-3xl px-2 pb-6">
          <div className="flex flex-col gap-6">
            <div className="px-3 py-0.5 bg-black bg-opacity-5 rounded-full w-fit">
              {subject}
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl font-medium">{post.title}</h2>
              <p className="text-sm text-black opacity-30">{post.created_at}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-3xl min-h-screen px-4 py-6 bg-white">
        <p className="pt-4 text-lg">{post.content}</p>
      </div>
    </div>
  );
}

export default PostPage;
