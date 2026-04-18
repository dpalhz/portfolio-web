import { useEffect, useRef, useState } from "react";

const TRAIL_LENGTH = 10;
const FOLLOW_SPEED = 0.24;

const CursorTrail = () => {
  const [isDesktop, setIsDesktop] = useState(true);
  const [isEnabled, setIsEnabled] = useState(true);

  const pointRef = useRef({ x: 0, y: 0 });
  const dotsRef = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 }))
  );
  const dotElementsRef = useRef([]);
  const frameRef = useRef(null);

  useEffect(() => {
    const mediaDesktop = window.matchMedia("(pointer: fine)");
    const mediaMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMediaState = () => {
      setIsDesktop(mediaDesktop.matches);
      setIsEnabled(!mediaMotion.matches);
    };

    syncMediaState();
    mediaDesktop.addEventListener("change", syncMediaState);
    mediaMotion.addEventListener("change", syncMediaState);

    return () => {
      mediaDesktop.removeEventListener("change", syncMediaState);
      mediaMotion.removeEventListener("change", syncMediaState);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop || !isEnabled) return undefined;

    const dots = dotsRef.current;

    const handleMove = (event) => {
      pointRef.current.x = event.clientX;
      pointRef.current.y = event.clientY;
    };

    const animate = () => {
      dots[0].x += (pointRef.current.x - dots[0].x) * FOLLOW_SPEED;
      dots[0].y += (pointRef.current.y - dots[0].y) * FOLLOW_SPEED;

      for (let index = 1; index < dots.length; index += 1) {
        dots[index].x += (dots[index - 1].x - dots[index].x) * FOLLOW_SPEED;
        dots[index].y += (dots[index - 1].y - dots[index].y) * FOLLOW_SPEED;
      }

      dotElementsRef.current.forEach((element, index) => {
        if (!element) return;

        const scale = (TRAIL_LENGTH - index) / TRAIL_LENGTH;
        const opacity = Math.max(0.08, scale * 0.55);

        element.style.transform = `translate3d(${dots[index].x}px, ${dots[index].y}px, 0) scale(${scale})`;
        element.style.opacity = `${opacity}`;
      });

      frameRef.current = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    frameRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [isDesktop, isEnabled]);

  if (!isDesktop || !isEnabled) return null;

  return (
    <div className="cursor-trail" aria-hidden="true">
      {Array.from({ length: TRAIL_LENGTH }).map((_, index) => (
        <span
          key={`trail-dot-${index}`}
          className="cursor-trail__dot"
          ref={(element) => {
            dotElementsRef.current[index] = element;
          }}
        />
      ))}
    </div>
  );
};

export default CursorTrail;
