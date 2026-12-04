import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/button";
import { whatsappUrl, GENERAL_MESSAGE } from "@/lib/utils";

const DecisionSection = () => {
  return (
    <section className="decision-section" aria-labelledby="decision-title">
      <div className="site-container decision-inner">
        <div>
          <Eyebrow light>O primeiro passo é seu</Eyebrow>
          <h2 id="decision-title">
            O seu futuro profissional começa com uma decisão.
          </h2>
          <p>
            Invista no conhecimento, desenvolva novas competências e descubra novas
            oportunidades com a MAGAF.
          </p>
        </div>
        <Button
          variant="white"
          href={whatsappUrl(GENERAL_MESSAGE)}
          target="_blank"
          rel="noreferrer"
        >
          Quero saber mais <ArrowUpRight aria-hidden="true" size={19} />
        </Button>
      </div>
    </section>
  );
};

export default DecisionSection;