import type { ReactNode } from "react";
import Eyebrow from "@/components/ui/Eyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  className?: string;
}

const SectionHeading = ({ eyebrow, title, intro, className = "" }: SectionHeadingProps) => {
  return (
    <div className={`section-heading ${className}`}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
};

export default SectionHeading;