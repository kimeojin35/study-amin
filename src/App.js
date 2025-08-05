import { BrowserRouter, Route, Routes } from "react-router-dom";
import Main from "./pages/Main";
import NotFound from "./pages/NotFound";
import SubjectPage from "./pages/SubjectPage";
import WritePage from "./pages/WritePage";
import { SubjectProvider } from "./contexts/subjectContext";
import AddSubjectPage from "./pages/AddSubjectPage";
import PostPage from "./pages/PostPage";

function App() {
  return (
    <div className="App font-pretendard">
      <BrowserRouter>
        <SubjectProvider>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/addsubject" element={<AddSubjectPage />} />
            <Route path="/write" element={<WritePage />} />
            <Route path="/subject/:subject/:id" element={<PostPage />} />
            <Route path="/subject/:subject" element={<SubjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SubjectProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
