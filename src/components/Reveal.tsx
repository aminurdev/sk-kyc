import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const Reveal = ({ children, className = "", delay = 0 }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const revealThresholdPx = 80;
    const isNearViewport = () =>
      el.getBoundingClientRect().top <= window.innerHeight + revealThresholdPx;

    if (isNearViewport()) {
      setVisible(true);
      return;
    }

    let done = false;
    const markVisible = () => {
      if (done) return;
      done = true;
      setVisible(true);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + revealThresholdPx
          ) {
            markVisible();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: `0px 0px ${revealThresholdPx}px 0px` },
    );

    const onScroll = () => {
      if (isNearViewport()) {
        markVisible();
      }
    };

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      done = true;
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const effectiveDelay = Math.min(delay, 120);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${effectiveDelay}ms` : "0ms" }}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
