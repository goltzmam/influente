"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function Metric({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [number, setNumber] = useState(value);
  const format = (v: number) => String(v).padStart(2, "0");

  useEffect(() => {
    if (!visible || reduceMotion) return;
    const animation = animate(0, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (latest) => setNumber(Math.round(latest)),
    });
    return () => animation.stop();
  }, [visible, reduceMotion, value]);

  return <span ref={ref}><span className="sr-only">{format(value)}</span><span aria-hidden="true">{format(number)}</span></span>;
}
