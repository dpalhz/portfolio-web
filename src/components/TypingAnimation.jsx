/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";

const TypingAnimation = ({
  text,
  speed = 150,
  delay = 500,
  cursorBlinkSpeed = 500,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);
  const [isCursorVisible, setIsCursorVisible] = useState(true);

  // Typing logic
  useEffect(() => {
    let typingTimeout;

    if (!isDeleting && index < text.length) {
      typingTimeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(index));
        setIndex(index + 1);
      }, speed);
    } else if (index === text.length && !isDeleting) {
      typingTimeout = setTimeout(() => {
        setIsDeleting(true);
      }, delay);
    } else if (isDeleting) {
      setDisplayedText("");
      setIndex(0);
      setIsDeleting(false);
      typingTimeout = setTimeout(() => {
        setDisplayedText(text.charAt(0));
        setIndex(1);
      }, delay);
    }

    return () => clearTimeout(typingTimeout);
  }, [index, isDeleting, text, speed, delay]);

  // Cursor blinking logic
  useEffect(() => {
    const cursorBlinkTimeout = setInterval(() => {
      setIsCursorVisible((prev) => !prev);
    }, cursorBlinkSpeed);

    return () => clearInterval(cursorBlinkTimeout);
  }, [cursorBlinkSpeed]);

  return (
    <span>
      {displayedText.split("").map((char, idx) => (
        <span key={idx} className="neon-letter">
          {char === " " ? "\u00A0" /* Non-breaking space */ : char}
        </span>
      ))}
      <span style={{ visibility: isCursorVisible ? "visible" : "hidden" }}>
        |
      </span>
    </span>
  );
};

export default TypingAnimation;
