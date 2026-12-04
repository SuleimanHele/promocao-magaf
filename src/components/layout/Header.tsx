import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoAsset from "@/assets/LOGO CENTRO MAGAF.jpg";
import { whatsappUrl, GENERAL_MESSAGE } from "@/lib/utils";

const navigationItems = [
  { label: "Início", href: "#inicio" },
  { label: "Formações", href: "#formacoes" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Vantagens", href: "#vantagens" },
  { label: "Contactos", href: "#contactos" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a
          className="brand-link"
          href="#inicio"
          aria-label="MAGAF — Centro de Formação Digital, início"
          onClick={closeMenu}
        >
          <img className="brand-logo" src={logoAsset} alt="MAGAF — Centro de Formação Digital" />
        </a>

        <nav
          className={`main-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Navegação principal"
          id="main-navigation"
        >
          {navigationItems.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a
            className="mobile-contact-link"
            href={whatsappUrl(GENERAL_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Fale connosco <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </nav>

        <a
          className="header-contact button button-primary"
          href={whatsappUrl(GENERAL_MESSAGE)}
          target="_blank"
          rel="noreferrer"
        >
          Fale connosco <ArrowUpRight aria-hidden="true" size={17} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}