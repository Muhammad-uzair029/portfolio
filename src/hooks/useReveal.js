import { useEffect, useRef } from "react";

// Adds .is-visible to every .reveal element inside the returned ref once it
// scrolls into view. Runs once per element.
const useReveal = () => {
  const ref = useRef(null);

  useEffect(() => {
    const targets = ref.current?.querySelectorAll(".reveal") ?? [];
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
};

export default useReveal;
