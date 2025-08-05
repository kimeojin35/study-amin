import { useState } from "react";
import { markdownToHtml } from "../hook/MarkdownToHtml";
import { useNavigate } from "react-router-dom";

function WritePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPreview, setIsPreview] = useState(false);

  const handleSave = () => {};

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="px-8 py-6 border-b border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900">포스트 작성</h1>
        </div>

        <div className="p-8">
          <div className="flex flex-col mb-6">
            <label
              htmlFor="title"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              제목
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 transition-all duration-200 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-gray-50 hover:bg-white"
              placeholder="제목을 입력하세요"
            />
          </div>

          <div className="flex flex-col mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                내용
              </label>
              <button
                onClick={() => setIsPreview(!isPreview)}
                className="flex items-center px-4 py-2 text-sm text-gray-600 transition-colors duration-200 rounded-lg bg-gray-50 hover:bg-gray-100"
              >
                {isPreview ? "편집 모드" : "미리보기"}
              </button>
            </div>

            {isPreview ? (
              <div className="prose p-6 border border-gray-200 rounded-xl min-h-[400px] bg-gray-50">
                {markdownToHtml(content)}
              </div>
            ) : (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-6 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition-all duration-200 min-h-[400px] bg-gray-50 hover:bg-white resize-none"
                placeholder="마크다운을 사용하여 내용을 작성하세요"
              />
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                setTitle("");
                setContent("");
                navigate(-1);
              }}
              className="flex items-center px-6 py-3 text-gray-600 transition-colors duration-200 bg-gray-100 rounded-xl hover:bg-gray-200"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-6 py-3 text-white transition-colors duration-200 bg-gray-900 rounded-xl hover:bg-gray-800"
            >
              저장
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WritePage;
