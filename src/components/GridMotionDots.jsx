import { useMemo } from "react";

const DOT_COUNT = 14;

const randomInRange = (min, max) => Math.random() * (max - min) + min;

const GridMotionDots = () => {
  const dots = useMemo(
    () =>
      Array.from({ length: DOT_COUNT }, (_, index) => {
        const startX = randomInRange(-5, 95);
        const startY = randomInRange(-5, 95);
        const endX = startX + randomInRange(-24, 24);
        const endY = startY + randomInRange(-24, 24);

        return {
          id: `grid-dot-${index}`,
          startX,
          startY,
          endX,
          endY,
          delay: randomInRange(0, 8),
          duration: randomInRange(7, 14),
          size: randomInRange(4, 7),
        };
      }),
    []
  );

  return (
    <div className="grid-motion-dots" aria-hidden="true">
      {dots.map((dot) => (
        <span
          key={dot.id}
          className="grid-motion-dot"
          style={{
            "--dot-start-x": `${dot.startX}vw`,
            "--dot-start-y": `${dot.startY}vh`,
            "--dot-end-x": `${dot.endX}vw`,
            "--dot-end-y": `${dot.endY}vh`,
            "--dot-delay": `${dot.delay}s`,
            "--dot-duration": `${dot.duration}s`,
            "--dot-size": `${dot.size}px`,
          }}
        />
      ))}
    </div>
  );
};

export default GridMotionDots;
