"use client";

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { codeSnippets } from "./snippets";

export function useTypedAnimation() {
  const typedRef = useRef<HTMLSpanElement>(null);
  const typedInstance = useRef<Typed | null>(null);

  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!typedRef.current) return;

    typedInstance.current = new Typed(typedRef.current, {
      strings: codeSnippets,
      typeSpeed: 8,
      backSpeed: 3,
      backDelay: 3000,
      loop: true,
      smartBackspace: true,
      showCursor: true,
      cursorChar: "█",
      onStart: () => setIsTyping(true),
      onComplete: () => setIsTyping(false),
      onStringTyped: () => setIsTyping(false),
    });

    return () => typedInstance.current?.destroy();
  }, []);

  const replay = () => {
    typedInstance.current?.destroy();

    if (!typedRef.current) return;

    typedInstance.current = new Typed(typedRef.current, {
      strings: codeSnippets,
      typeSpeed: 8,
      backSpeed: 3,
      backDelay: 3000,
      loop: true,
      smartBackspace: true,
      showCursor: true,
      cursorChar: "█",
    });
  };

  return {
    typedRef,
    replay,
    isTyping,
  };
}
