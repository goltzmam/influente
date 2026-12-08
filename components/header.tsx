"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "../app/site-data";
import { Brand } from "./brand";

export function Header({ home = false }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-solid" : ""}`}>
      <div className="shell header-inner">
        <Link href={home ? "#inicio" : "/"}><Brand /></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(({ href, label }) => <Link key={href} href={home ? href : `/${href}`}>{label}</Link>)}
        </nav>
        <Link href={home ? "#empresas" : "/#empresas"} className="header-cta">Explore o ecossistema <ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" type="button" aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={25} /></button>
      </div>
      <dialog ref={dialog} className="mobile-menu" aria-labelledby="mobile-menu-label">
        <div className="mobile-menu-top">
          <span id="mobile-menu-label"><Brand /></span>
          <button type="button" aria-label="Fechar menu" onClick={() => dialog.current?.close()}><X size={28} /></button>
        </div>
        <nav aria-label="Navegação móvel">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={home ? href : `/${href}`} onClick={() => dialog.current?.close()}>{label}<ArrowUpRight size={24} /></Link>
          ))}
        </nav>
        <Link href={home ? "#empresas" : "/#empresas"} className="button button-primary" onClick={() => dialog.current?.close()}>Explore o ecossistema <ArrowUpRight size={18} /></Link>
      </dialog>
    </header>
  );
}
