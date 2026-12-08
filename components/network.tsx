"use client";

import Link from "next/link";
import { type CSSProperties, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { companies, companyHref } from "../app/site-data";
import { Brand } from "./brand";

export function Network() {
  const [active, setActive] = useState(companies[0]);
  return (
    <div className="network">
      <div className="network-map">
        <svg className="network-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {companies.map(({ id }, index) => {
            const angle = (2 * Math.PI * index) / companies.length - Math.PI / 2;
            return <line key={id} x1={50} y1={50} x2={50 + 33 * Math.cos(angle)} y2={50 + 34 * Math.sin(angle)} stroke="#69744d" vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        <div className="network-center"><Brand /></div>
        <div className="network-nodes">
          {companies.map((company, index) => (
            <Link key={company.id} href={companyHref(company.id)} className={active.id === company.id ? "network-node is-active" : "network-node"}
              style={{ "--angle": `${(360 * index) / companies.length - 90}deg` } as CSSProperties}
              onFocus={() => setActive(company)} onPointerEnter={() => setActive(company)} aria-describedby={`network-${company.id}`}>
              <span>{company.shortName}</span><ArrowUpRight size={15} />
              <span className="sr-only" id={`network-${company.id}`}>{company.category}. {company.summary}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="network-description" aria-live="polite">
        <span className="eyebrow">{active.category}</span>
        <p>{active.summary}</p>
      </div>
    </div>
  );
}
