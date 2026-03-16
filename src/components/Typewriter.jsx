import { useEffect, useState } from "react";

export default function Typewriter({ words = [], speed = 80, pause = 1200 }) {
  const safeWords = Array.isArray(words) ? words.filter(Boolean) : [];

  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (safeWords.length === 0) return;

    const current = safeWords[index % safeWords.length];
    let timeout;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length - 1));
        }, speed / 2);
      } else {
        setDeleting(false);
        setIndex((prev) => prev + 1);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, safeWords, speed, pause]);

  return (
    <span className="inline-flex items-center">
      {text}
      <span className="ml-1 h-5 w-[2px] animate-pulse bg-zinc-100" />
    </span>
  );
}