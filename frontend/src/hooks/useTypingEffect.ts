import { useEffect, useState } from "react";

export function useTypingEffect(words: string[], delay = 1800) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const word = words[index] ?? "";
    let current = 0;
    const typeTimer = setInterval(() => {
      current += 1;
      setDisplayed(word.slice(0, current));

      if (current >= word.length) {
        clearInterval(typeTimer);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % words.length);
          setDisplayed("");
        }, delay);
      }
    }, 60);

    return () => clearInterval(typeTimer);
  }, [delay, index, words]);

  return displayed;
}
