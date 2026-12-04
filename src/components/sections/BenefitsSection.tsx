import { ArrowRight, Check } from "lucide-react";
import { courseBenefits } from "@/lib/magaf-content";
import { benefitIcons } from "@/lib/icons";
import Eyebrow from "@/components/ui/Eyebrow";

const BenefitsSection = () => {
  return (
    <section
      className="benefits-section section-space"
      id="vantagens"
      aria-labelledby="benefits-title"
    >
      <div className="site-container benefits-layout">
        <div className="benefits-intro">
          <Eyebrow light>A sua próxima etapa</Eyebrow>
          <h2 id="benefits-title">
            Mais do que uma formação, <span>um investimento no seu futuro.</span>
          </h2>
          <a className="text-link text-link-light" href="#contactos">
            Descubra as vantagens <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
        <ul className="benefit-list">
          {courseBenefits.map((benefit, index) => {
            const Icon = benefitIcons[index] ?? Check;
            return (
              <li className="benefit-row" key={benefit}>
                <span className="benefit-count">0{index + 1}</span>
                <span className="benefit-icon">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                </span>
                <span className="benefit-name">{benefit}</span>
                <Check className="benefit-check" aria-hidden="true" size={18} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default BenefitsSection;