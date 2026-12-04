import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/LOGO CENTRO MAGAF.png";
import WhatsAppButton from "@/components/common/WhatsAppButton"; // Import default (sem chavetas)

const MAIN_NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#formacoes", label: "Formações" },
  { href: "#contactos", label: "Contactos" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#E5E5E5]/40 bg-[#FFFFFF]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
          aria-label="MAGAF — Centro de Formação Digital, início"
        >
          <img
            src={logoAsset}
            alt="MAGAF"
            className="h-10 w-10 rounded-md object-contain"
          />
          <div className="leading-tight">
            <div className="font-heading text-base font-bold text-[#0B0B0B]">
              MAGAF
            </div>
            <div className="text-[9px] font-medium uppercase tracking-wider text-[#4B4B4B]">
              Centro de Formação Digital
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {MAIN_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4B4B4B] transition-colors duration-200 hover:text-[#E10600]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA - Usando o componente unificado com a variante verde */}
        <WhatsAppButton
          variant="whatsapp"
          size="md"
          label="Falar no WhatsApp"
          className="hidden lg:inline-flex"
        />

        {/* Mobile toggle */}
        <button
          className="lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? (
            <X className="h-6 w-6 text-[#0B0B0B]" />
          ) : (
            <Menu className="h-6 w-6 text-[#0B0B0B]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="lg:hidden border-t border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-xl">
          <div className="flex flex-col gap-4 px-5 py-5">
            {MAIN_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#4B4B4B] transition-colors duration-200 hover:text-[#E10600]"
              >
                {item.label}
              </a>
            ))}
            
            {/* Mobile CTA - Usando o componente unificado */}
            <WhatsAppButton
              variant="whatsapp"
              size="md"
              label="Falar no WhatsApp"
              className="mt-2 w-full justify-center"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;