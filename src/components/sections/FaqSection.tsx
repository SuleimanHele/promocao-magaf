import { ArrowUpRight, ChevronDown } from "lucide-react";
import { faqContent } from "@/lib/magaf-content";
import Eyebrow from "@/components/ui/Eyebrow";
import { whatsappUrl, GENERAL_MESSAGE } from "@/lib/utils";

const FaqSection = () => {
  return (
    <section className="faq-section section-space" id="faq" aria-labelledby="faq-title">
      <div className="site-container faq-layout">
        <div className="faq-intro">
          <Eyebrow>Respostas directas</Eyebrow>
          <h2 id="faq-title">
            Perguntas <span>frequentes.</span>
          </h2>
          <p>Encontre aqui as respostas essenciais sobre as formações MAGAF.</p>
          <a
            className="faq-contact"
            href={whatsappUrl(GENERAL_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            Ainda tem dúvidas? Fale connosco <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="faq-list">
          {faqContent.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                <span>{item.question}</span>
                <ChevronDown className="faq-chevron" aria-hidden="true" size={19} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;