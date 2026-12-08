import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { Header } from "../../../components/header";
import { Footer } from "../../../components/footer";
import { appStores, companies, companyHref, ledPanels } from "../../site-data";
import { companyStories } from "../../company-stories";

type CompanyPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return companies.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: CompanyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = companies.find(({ id }) => id === slug);
  if (!company) return {};
  const title = `${company.name} | Grupo Influente`;
  return { title, description: company.summary, openGraph: { title, description: company.summary } };
}

export default async function CompanyPage({ params }: CompanyPageProps) {
  const { slug } = await params;
  const index = companies.findIndex(({ id }) => id === slug);
  if (index === -1) notFound();
  const company = companies[index];
  const next = companies[(index + 1) % companies.length];
  const story = companyStories[company.id as keyof typeof companyStories];

  return (
    <>
      <a className="skip-link" href="#empresa">Ir para o conteúdo</a>
      <Header />
      <main id="empresa" className={`company-page theme-${slug}`} style={{ "--theme": company.color } as CSSProperties}>
        <div className="company-hero">
          <div className="shell company-hero-inner">
            <Link className="company-back eyebrow" href="/#empresas"><ArrowLeft size={17} /> Ecossistema</Link>
            <div className="company-hero-picture">
              <Image src={company.cover} alt={company.imageAlt} fill preload sizes="(max-width: 760px) 92vw, 85vw" />
            </div>
            <div className="company-hero-copy">
              <p className="eyebrow company-hero-tag"><span className="signal" /> {company.category}</p>
              <h1>{company.name}</h1>
              <p className="company-hero-headline">{company.headline}</p>
              <a href={company.url} className="button company-button">Visitar site oficial <ArrowUpRight size={18} /></a>
            </div>
            {slug === "midia" && <div className="company-hero-stat"><strong>{ledPanels}</strong><span className="eyebrow">Painéis de LED</span></div>}
          </div>
        </div>

        <section className="company-story section" aria-labelledby="company-story-title">
          <div className="shell">
            <div className="story-intro">
              <p className="eyebrow">Sobre a empresa</p>
              <div>
                <h2 id="company-story-title">{story?.title ?? company.headline}</h2>
                <p>{company.description}</p>
              </div>
            </div>
            {story && <ul className="story-features">
              {story.features.map(({ title, text }, featureIndex) => (
                <li key={title}>
                  {slug === "midia" ? <MapPin size={20} /> : <span className="eyebrow">{String(featureIndex + 1).padStart(2, "0")}</span>}
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>}
            {slug === "upplin" && appStores.map(({ label, url }) => url && <a className="text-link" href={url} key={label}>{label}<ArrowUpRight size={18} /></a>)}
          </div>
        </section>
        <div className="company-next">
          <Link className="shell" href={companyHref(next.id)}>
            <div><span className="eyebrow">Próxima empresa</span><strong>{next.name}</strong></div>
            <span className="next-arrow"><ArrowRight size={28} /></span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
