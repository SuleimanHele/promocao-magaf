import { ArrowRight, MapPin } from "lucide-react";
import logoAsset from "@/assets/LOGO CENTRO MAGAF.jpg";
import Eyebrow from "@/components/ui/Eyebrow";

const AboutSection = () => {
  return (
    <section className="about-section section-space" id="sobre" aria-labelledby="about-title">
      <div className="site-container about-layout">
        <div className="about-brand-block">
          <span className="about-accent" aria-hidden="true" />
          <img src={logoAsset} alt="MAGAF — Centro de Formação Digital" />
          <span className="about-location">
            <MapPin aria-hidden="true" size={16} /> Kilamba – G-27
          </span>
        </div>
        <div className="about-copy">
          <Eyebrow>Sobre a MAGAF</Eyebrow>
          <h2 id="about-title">
            Competências para um mundo em <span>constante evolução.</span>
          </h2>
          <p>
            A MAGAF é um Centro de Formação Digital dedicado ao desenvolvimento de
            competências e à capacitação de pessoas para os desafios do mercado actual.
          </p>
          <p>
            Através de formações em áreas estratégicas do ambiente digital e
            empresarial, procuramos proporcionar conhecimentos relevantes e ferramentas
            práticas para o desenvolvimento pessoal e profissional.
          </p>
          <a className="text-link" href="#formacoes">
            Conheça as formações <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;