import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { companies, companyHref, navigation } from "../app/site-data";

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Link href="/"><Brand /></Link>
            <p>Comunicação. Mídia. Tecnologia. Experiências.</p>
          </div>
          <nav aria-label="Navegação no rodapé">
            <p className="eyebrow">Navegação</p>
            {navigation.map(({ href, label }) => <Link key={href} href={`/${href}`}>{label}</Link>)}
          </nav>
          <nav aria-label="Empresas do Grupo">
            <p className="eyebrow">Empresas</p>
            {companies.map(({ id, name }) => <Link key={id} href={companyHref(id)}>{name} <ArrowUpRight size={13} /></Link>)}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Grupo Influente</span>
          <a href={home ? "#inicio" : "#empresa"}>Voltar ao topo <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
