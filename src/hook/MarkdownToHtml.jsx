export const markdownToHtml = (markdown) => {
  const lines = markdown.split("\n");

  return lines.map((line, index) => {
    // 헤더 처리
    if (line.startsWith("### ")) {
      return (
        <p className="text-xl font-semibold" key={index}>
          {line.slice(4)}
        </p>
      );
    }
    if (line.startsWith("## ")) {
      return (
        <p className="text-2xl font-semibold" key={index}>
          {line.slice(3)}
        </p>
      );
    }
    if (line.startsWith("# ")) {
      return (
        <p className="text-3xl font-semibold" key={index}>
          {line.slice(2)}
        </p>
      );
    }

    // 굵은 글씨 처리
    if (line.includes("**")) {
      const parts = line.split("**");
      return (
        <p key={index}>
          {parts[0]}
          <strong>{parts[1]}</strong>
          {parts[2]}
        </p>
      );
    }

    // 기울임 글씨 처리
    if (line.includes("*")) {
      const parts = line.split("*");
      return (
        <p key={index}>
          {parts[0]}
          <em>{parts[1]}</em>
          {parts[2]}
        </p>
      );
    }

    // 리스트 처리
    if (line.startsWith("- ")) {
      return (
        <ul className="list-disc" key={index}>
          <li>{line.slice(2)}</li>
        </ul>
      );
    }

    if (line.startsWith("> ")) {
      return (
        <div className="pl-3 border-l-2 border-l-black">{line.slice(2)}</div>
      );
    }

    // 기본 텍스트 처리
    return <p key={index}>{line}</p>;
  });
};
