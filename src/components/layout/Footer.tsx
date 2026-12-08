import { 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Mail, 
  Sparkles, 
  FileText,
  MessageCircle
} from "lucide-react";
import logoAsset from "@/assets/LOGO CENTRO MAGAF.png";
import { courseSchedule, magafContact } from "@/lib/magaf-content";
import { whatsappUrl, GENERAL_MESSAGE } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-black py-16">
      {/* Linha superior subtil */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto max-w-7xl px-5 relative z-10">
        {/* Grelha simplificada: Marca + Contactos */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Coluna 1 e 2: Marca */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img 
                src={logoAsset} 
                alt="MAGAF" 
                className="h-10 w-10 object-contain rounded-md" 
              />
              <div className="leading-tight">
                <div className="font-bold text-white text-base">MAGAF</div>
                <div className="text-[9px] uppercase tracking-wider text-white/50">
                  Centro de Formação Digital
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Transformamos conhecimento em resultados reais no mercado digital moderno. Formação prática, mentoria e consultoria para empreendedores e empresas.
            </p>
            <div className="mt-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-[#E10600] text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                Formação prática e orientada a resultados
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <FileText className="h-3.5 w-3.5" />
                <span>NIF: <span className="text-white/60 font-medium">5002002558</span></span>
              </div>
            </div>
          </div>

          {/* Coluna 3: Links Rápidos */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#inicio" className="hover:text-[#E10600] transition">Início</a></li>
              <li><a href="#formacoes" className="hover:text-[#E10600] transition">Formações</a></li>
              <li><a href="#contactos" className="hover:text-[#E10600] transition">Contactos</a></li>
            </ul>
          </div>

          {/* Coluna 4: Contactos e Redes */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Contactos</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#E10600]" />
                <a 
                  href={whatsappUrl(GENERAL_MESSAGE)} 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-[#E10600] transition"
                >
                  {magafContact.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#E10600]" />
                <a href="mailto:geral@magaf.ao" className="hover:text-[#E10600] transition">
                  geral@magaf.ao
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#E10600]" />
                <span>{courseSchedule.location}</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3 text-white/60">
              <a 
                href="https://www.instagram.com/magaf_formacao_digital" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Instagram" 
                className="hover:text-[#E10600] transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.facebook.com/share/18tMiBZLMS/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Facebook" 
                className="hover:text-[#E10600] transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              {/* Ícone do TikTok em SVG (para manter a consistência) */}
              <a 
                href="https://www.tiktok.com/@magaf02?_r=1&_t=ZS-9Bx8JO0GKtm" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="TikTok" 
                className="hover:text-[#E10600] transition"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a 
                href={whatsappUrl(GENERAL_MESSAGE)} 
                target="_blank" 
                rel="noreferrer" 
                aria-label="WhatsApp" 
                className="hover:text-[#E10600] transition"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} MAGAF · Centro de Formação Digital. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;