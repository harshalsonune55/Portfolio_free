
import React, { useState, useRef, useEffect } from "react";

const CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

function ScrambleText({ text, duration = 1200 }) {
  const [displayText, setDisplayText] = useState(() =>
    text
      .split("")
      .map((char) =>
        char === " " || char === "\n"
          ? char
          : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]
      )
      .join("")
  );

  const [hasAnimated, setHasAnimated] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleMouseEnter = () => {
    if (hasAnimated) return;

    setHasAnimated(true);

    let progress = 0;
    const intervalTime = 20;
    const totalSteps = Math.ceil(duration / intervalTime);
    const step = Math.ceil(text.length / totalSteps);

    intervalRef.current = setInterval(() => {
      progress += step;

      const output = text
        .split("")
        .map((char, index) => {
          if (char === " " || char === "\n" || index < progress) {
            return char;
          }

          return CHARACTERS[
            Math.floor(Math.random() * CHARACTERS.length)
          ];
        })
        .join("");

      setDisplayText(output);

      if (progress >= text.length) {
        setDisplayText(text);
        clearInterval(intervalRef.current);
      }
    }, intervalTime);
  };

  return (
    <span
      className="scramble-text"
      onMouseEnter={handleMouseEnter}
    >
      {displayText}
    </span>
  );
}

export default ScrambleText;
