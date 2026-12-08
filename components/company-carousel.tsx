"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { companies, companyHref } from "../app/site-data";

export function CompanyCarousel() {
  const [selected, setSelected] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const swiped = useRef(false);
  const total = companies.length;
  const move = (direction: number) => setSelected((index) => (index + direction + total) % total);

  return (
    <div className="portfolio-carousel" role="region" aria-roledescription="carrossel" aria-label="Empresas do Grupo Influente"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.target instanceof HTMLAnchorElement) stage.current?.focus({ preventScroll: true });
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <motion.div ref={stage} tabIndex={-1} className="portfolio-stage" onPointerDownCapture={() => { swiped.current = false; }} onPanEnd={(_, { offset }) => {
        if (Math.abs(offset.x) > 45 && Math.abs(offset.x) > Math.abs(offset.y) * 1.2) {
          swiped.current = true;
          move(offset.x < 0 ? 1 : -1);
        }
      }}>
        {companies.map((company, index) => {
          const half = Math.floor(total / 2);
          const offset = (index - selected + total + half) % total - half;
          return (
            <Link key={company.id} id={company.id} href={companyHref(company.id)} className="portfolio-slide"
              style={{ "--offset": offset, "--depth": Math.abs(offset), "--slide-color": company.color } as CSSProperties}
              data-current={offset === 0} data-distant={Math.abs(offset) > 1} inert={Math.abs(offset) > 1}
              draggable={false} onClick={(event) => {
                if (event.detail > 0 && swiped.current) event.preventDefault();
              }}>
              <Image src={company.cover} alt="" fill draggable={false} sizes="(max-width: 650px) 76vw, 386px" />
              <span className="slide-kicker eyebrow">{company.category}</span>
              <span className="slide-copy">
                <span className="slide-name">{company.name}</span>
                <span className="slide-summary">{company.summary}</span>
              </span>
              <span className="slide-arrow"><ArrowUpRight size={22} /></span>
            </Link>
          );
        })}
      </motion.div>
      <div className="shell portfolio-controls">
        <p className="portfolio-counter eyebrow" aria-live="polite" aria-atomic="true">
          {String(selected + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}<span className="sr-only"> — {companies[selected].name}</span>
        </p>
        <div className="portfolio-index" aria-label="Selecionar empresa">
          {companies.map(({ id, name, shortName }, index) => (
            <button key={id} type="button" aria-current={index === selected ? "true" : undefined}
              aria-label={`Selecionar ${name}`} onClick={() => setSelected(index)}>
              <span>{shortName}</span>
            </button>
          ))}
        </div>
        <div className="portfolio-arrows">
          <button type="button" aria-label="Empresa anterior" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          <button type="button" aria-label="Próxima empresa" onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
    </div>
  );
}
