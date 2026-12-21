import React, { useEffect, useRef, useState } from "react";

// Counts a stat like "6+" up from 0 the first time it scrolls into view.
// Until then it renders the final value, so prerendered HTML and no-JS
// visitors see the real number. Non-numeric values render unchanged.
const CountUp = ({ value, duration = 900 }) => {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [current, setCurrent] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (target === null || !el || reduceMotion || !("IntersectionObserver" in window)) return undefined;

    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCurrent(Math.round(eased * target));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setCurrent(0);
      frame = requestAnimationFrame(tick);
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  if (target === null) return value;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {current}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
