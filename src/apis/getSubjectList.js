import { supabase } from "../supabase";

export const getPages = async (name) => {
  const { data, error } = await supabase
    .from("pages")
    .select("id, title, content")
    .eq("subject_name", name);

  return data;
};

export const addSubject = async (name, description) => {
  const { data, error } = await supabase
    .from("subject")
    .insert([{ name, description }]);

  if (error) {
    console.error("과목 추가 중 오류 발생:", error);
    alert("과목 추가 실패");
    return null;
  }

  return data;
};

export const getSubjectList = async () => {
  try {
    // 1. 과목 정보 가져오기
    const { data: subjects, error } = await supabase
      .from("subject")
      .select("name, description");

    if (error) throw error;

    // 2. 각 과목별 페이지 개수 & 최근 3개 문서 가져오기
    const subjectsWithDetails = await Promise.all(
      subjects.map(async (subject) => {
        // (1) 페이지 개수 조회
        const { count } = await supabase
          .from("pages")
          .select("*", { count: "exact", head: true })
          .eq("subject_name", subject.name);

        // (2) 최근 작성된 페이지 3개 가져오기
        const { data: recentPages } = await supabase
          .from("pages")
          .select("*")
          .eq("subject_name", subject.name)
          .limit(3);

        return {
          ...subject,
          pageCount: count || 0,
          recentPages: recentPages || [], // 최근 페이지 목록 추가
        };
      })
    );

    return subjectsWithDetails;
  } catch (err) {
    console.error(err.message);
    return [];
  }
};

export const getPostById = async (id) => {
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching post:", error);
    return null;
  }

  return data;
};

export const addPost = async (title, content, subject_name) => {
  const { data, error } = await supabase
    .from("pages")
    .insert([{ title, content, subject_name }]);

  if (error) {
    console.error("오류 발생:", error);
    alert("포스트 작성 실패");
    return null;
  }

  return data;
};
