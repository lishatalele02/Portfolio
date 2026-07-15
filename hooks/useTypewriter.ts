"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through a list of strings with a typewriter effect.
 * Respects prefers-reduced-motion by skipping straight to each full word.
 */
export function useTypewriter(words: string[], typeSpeed = 70, pause = 1400) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayed(words[wordIndex]);
      const timeout = setTimeout(() => {
        setWordIndex((i) => (i + 1) % words.length);
      }, pause);
      return () => clearTimeout(timeout);
    }

    const currentWord = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex <= currentWord.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentWord.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, typeSpeed);
    } else if (!deleting && charIndex > currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentWord.slice(0, charIndex));
        setCharIndex((c) => c - 1);
      }, typeSpeed / 2);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, typeSpeed, pause]);

  return displayed;
}
