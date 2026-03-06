import { useEffect, useState } from "react";

export function useTypingEffect(words: readonly string[], delay = 1800, speed = 60) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (words.length === 0) {
      setDisplayed("");
      return;
    }

    const word = words[index] ?? "";

    const timer = window.setTimeout(() => {
      if (displayed.length < word.length) {
        setDisplayed(word.slice(0, displayed.length + 1));
        return;
      }

      setDisplayed("");
      setIndex((prev) => (prev + 1) % words.length);
    }, displayed.length < word.length ? speed : delay);

    return () => window.clearTimeout(timer);
  }, [delay, displayed, index, speed, words]);

  return displayed;
}
