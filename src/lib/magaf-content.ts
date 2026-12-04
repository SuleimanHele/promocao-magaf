// src/lib/magaf-content.ts

export interface CourseDetail {
  id: "marketing-digital" | "trafego-pago" | "importacao" | "inteligencia-artificial";
  name: string;
  description: string;
  priceKz: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CourseSchedule {
  durationDays: number;
  location: string;
  startTime: string;
  endTime: string;
  availableDays: string;
}

export interface MagafContact {
  whatsapp: string;
  phone: string;
  displayPhone: string;
}

export const courseDetails: CourseDetail[] = [
  {
    id: "marketing-digital",
    name: "Marketing Digital",
    description:
      "Aprenda a criar, gerir e escalar estratégias de marketing nas principais plataformas digitais, do planeamento à execução.",
    priceKz: 25000,
  },
  {
    id: "trafego-pago",
    name: "Tráfego Pago",
    description:
      "Domine campanhas de anúncios no Facebook, Instagram e Google, com foco em resultados, segmentação e optimização de investimento.",
    priceKz: 25000,
  },
  {
    id: "importacao",
    name: "Importação",
    description:
      "Compreenda o processo de importação, desde a negociação com fornecedores até à logística e legalização da mercadoria.",
    priceKz: 25000,
  },
  {
    id: "inteligencia-artificial",
    name: "Inteligência Artificial",
    description:
      "Explore ferramentas de IA aplicadas ao dia-a-dia profissional e empresarial, com práticas para ganhar produtividade.",
    priceKz: 25000,
  },
];

export const courseBenefits: string[] = [
  "Certificado de participação",
  "Conteúdo prático e actualizado",
  "Aulas dinâmicas e interactivas",
  "Formadores experientes",
  "Preparação para o mercado",
];

export const courseSchedule: CourseSchedule = {
  durationDays: 2,
  location: "Kilamba – G-27",
  startTime: "09:00",
  endTime: "17:00",
  availableDays: "Segunda a sábado",
};

export const faqContent: FaqItem[] = [
  {
    question: "Como posso fazer a minha inscrição?",
    answer:
      "A inscrição é feita directamente com a equipa MAGAF através do WhatsApp ou telefone. Basta indicar a formação de interesse e receberás todas as instruções.",
  },
  {
    question: "As formações incluem certificado?",
    answer:
      "Sim. Todos os participantes que concluam a formação com aproveitamento recebem um certificado de participação emitido pela MAGAF.",
  },
  {
    question: "Qual é a duração de cada formação?",
    answer: `Cada formação tem a duração de ${courseSchedule.durationDays} dias, com sessões de ${courseSchedule.startTime} às ${courseSchedule.endTime}.`,
  },
  {
    question: "Onde decorrem as formações?",
    answer: `As formações decorrem no Kilamba, no espaço MAGAF (${courseSchedule.location}).`,
  },
  {
    question: "Preciso de conhecimentos prévios?",
    answer:
      "Não é obrigatório. As formações estão estruturadas para acolher tanto iniciantes como pessoas que já tenham alguma experiência na área.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Aceitamos pagamento em kwanzas, por transferência bancária ou em numerário. Fala connosco pelo WhatsApp para conhecer todas as opções.",
  },
];

export const magafContact: MagafContact = {
  // Código de Angola + Número, sem espaços nem "+"
  whatsapp: "244936351564",
  
  // Formato internacional para o link "tel:"
  phone: "+244936351564",
  
  // Formato visualmente agradável para o utilizador
  displayPhone: "+244 936 351 564",
};