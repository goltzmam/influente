"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type IrisScrollProps = {
  title: string;
  image: string;
  children: ReactNode;
};

export function IrisScroll({ title, image, children }: IrisScrollProps) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.35, 0.8], [
    "circle(8% at 50% 51%)", "circle(23% at 50% 51%)", "circle(74% at 50% 51%)",
  ]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1.18, 1]);
  const opacity = useTransform(scrollYProgress, [0.42, 0.76], [0, 1]);

  return (
    <section ref={section} className="iris-section" aria-label={title}>
      <div className="iris-frame">
        <p className="iris-title" aria-hidden="true">{title}</p>
        <motion.div className="iris-image" style={{ clipPath }}>
          <motion.div className="iris-photo" style={{ scale }}>
            <Image src={image} alt="" fill sizes="100vw" />
          </motion.div>
        </motion.div>
        <motion.div className="iris-copy shell" style={{ opacity }}>{children}</motion.div>
      </div>
    </section>
  );
}
