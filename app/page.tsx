import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { CompanyCarousel } from "../components/company-carousel";
import { Footer } from "../components/footer";
import { IrisScroll } from "../components/iris-scroll";
import { Header } from "../components/header";
import { Metric } from "../components/motion-details";
import { Network } from "../components/network";
import { cities, companyHref, ledPanels, metrics } from "./site-data";

export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
      <Header home />
      <main id="conteudo">
        <section className="front-hero" id="inicio" aria-labelledby="hero-title">
          <div className="shell front-grid">
            <div className="front-copy">
              <p className="eyebrow front-kicker"><span className="signal" /> Grupo Influente / Ecossistema empresarial</p>
              <h1 id="hero-title">Diferentes negócios.<br /><em>Infinitas possibilidades.</em></h1>
              <p className="front-lead">Conectamos marcas, pessoas e experiências por meio da comunicação, da mídia, da tecnologia e do entretenimento.</p>
              <div className="front-actions">
                <a className="button button-primary" href="#empresas">Explore as empresas <ArrowRight size={19} /></a>
                <a className="front-about" href="#grupo">Conheça o Grupo <ArrowDown size={16} /></a>
              </div>
            </div>
            <div className="front-media">
              <Image src="/images/influente-cover.webp" alt="" fill preload sizes="(max-width: 760px) 94vw, 53vw" />
              <div className="front-image-caption eyebrow">
                <span>Comunicação · Mídia</span><span>Tecnologia · Experiências</span>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio" id="empresas" aria-labelledby="empresas-title">
          <div className="shell portfolio-intro">
            <p className="eyebrow section-label">01 / Nosso ecossistema</p>
            <h2 id="empresas-title">Uma visão.<br />Múltiplas formas de transformar<span>.</span></h2>
          </div>
          <CompanyCarousel />
        </section>

        <section className="light section" id="grupo" aria-labelledby="grupo-title">
          <div className="shell">
            <p className="eyebrow section-label">02 / Quem somos</p>
            <div className="manifesto reveal">
              <h2 id="grupo-title">Grandes conexões criam grandes transformações<span className="accent-dark">.</span></h2>
              <div className="prose">
                <p>Somos um ecossistema de empresas que acredita no poder da comunicação, da tecnologia e das experiências para conectar pessoas, transformar mercados e ampliar possibilidades.</p>
                <p>Reunimos diferentes competências, negócios e visões em uma mesma direção: construir soluções relevantes para um mundo em constante transformação.</p>
                <p><strong>Mais do que empresas, construímos conexões.</strong></p>
              </div>
            </div>
            <h3 className="eyebrow metrics-label" id="numeros">O Grupo em números</h3>
            <dl className="metrics" aria-labelledby="numeros">
              {metrics.map(({ value, label }) => (
                <div className="metric" key={label}>
                  <dt>{label}</dt>
                  <dd><Metric value={value} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <IrisScroll title="O que nos move" image="/images/presenca.webp">
          <p className="eyebrow">Grupo Influente</p>
          <h2>O futuro é feito<br /> de conexões<span>.</span></h2>
        </IrisScroll>

        <section className="section connections" id="conexoes" aria-labelledby="conexoes-title">
          <div className="shell">
            <p className="eyebrow section-label">03 / Conexões</p>
            <div className="connections-layout">
              <div className="reveal">
                <h2 id="conexoes-title">O poder de fazer parte de algo maior.</h2>
                <div className="prose">
                  <p>Diferentes especialidades. Novas oportunidades. Uma visão compartilhada de futuro.</p>
                  <p>Nosso ecossistema conecta comunicação, mídia, tecnologia, produção e entretenimento para ampliar possibilidades e criar novas experiências.</p>
                </div>
              </div>
              <Network />
            </div>
          </div>
        </section>

        <section className="section light presence" id="presenca" aria-labelledby="presenca-title">
          <div className="shell">
            <p className="eyebrow section-label">04 / Nossa presença</p>
            <h2 id="presenca-title" className="reveal">Conectados ao<br /> que acontece<span className="accent-dark">.</span></h2>
            <div className="presence-layout">
              <figure className="presence-visual">
                <Image src="/images/presenca.webp" alt="Imagem ilustrativa de uma orla urbana ao anoitecer, inspirada em Fortaleza" fill sizes="(max-width: 760px) 100vw, 60vw" />
                <figcaption>Ceará, Brasil <span>Imagem ilustrativa</span></figcaption>
              </figure>
              <div className="presence-info">
                <p className="eyebrow">Influente Mídia / {ledPanels} painéis de LED</p>
                <ul className="city-list">
                  {cities.map((city) => <li key={city}><MapPin size={17} />{city}</li>)}
                </ul>
                <p><strong>Influente Ads no Brasil</strong><br />A plataforma conecta anunciantes a oportunidades de mídia distribuídas pelo país.</p>
                <Link href={companyHref("ads")} className="text-link">Conheça a Influente Ads <ArrowUpRight size={17} /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section closing" aria-labelledby="closing-title">
          <div className="closing-lines" aria-hidden="true" />
          <div className="shell closing-inner reveal">
            <h2 id="closing-title">O futuro é feito<br /> de conexões<span>.</span></h2>
            <p>Continuamos construindo novas possibilidades, desenvolvendo negócios e conectando mercados. Porque influenciar é mais do que ser visto. <strong>É transformar.</strong></p>
            <p className="signature">Grupo Influente.</p>
            <a href="#empresas" className="button button-primary">Explore nossas empresas <ArrowUpRight size={19} /></a>
          </div>
        </section>
      </main>

      <Footer home />
    </>
  );
}
