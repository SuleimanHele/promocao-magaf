import marketingImg from "@/assets/cursos/marketing-digital.webp";
import trafegoImg from "@/assets/cursos/trafego-pago.webp";
import importacaoImg from "@/assets/cursos/importacao.webp";
import iaImg from "@/assets/cursos/inteligencia artificial.webp";

export interface Formation {
  id: number;
  slug: string;
  title: string;
  image: string;
  mode: string;
  duration: string;
  day: string;
  price: string;
  features: string[];
  isPremium?: boolean;
  isAvailable?: boolean;
  isRecorded?: boolean;
}

export const formations: Formation[] = [
  {
    id: 1,
    slug: "marketing-digital",
    title: "Marketing Digital",
    image: marketingImg,
    mode: "Presencial",
    duration: "2 dias por curso",
    day: "Segunda a Sábado",
    price: "25.000 Kz",
    features: ["Redes Sociais", "Estratégia", "Conteúdo"],
    isAvailable: true,
  },
  {
    id: 2,
    slug: "trafego-pago",
    title: "Tráfego Pago",
    image: trafegoImg,
    mode: "Presencial",
    duration: "2 dias por curso",
    day: "Segunda a Sábado",
    price: "25.000 Kz",
    features: ["Meta Ads", "Google Ads", "Segmentação"],
    isAvailable: true,
  },
  {
    id: 3,
    slug: "importacao",
    title: "Importação",
    image: importacaoImg,
    mode: "Presencial",
    duration: "2 dias por curso",
    day: "Segunda a Sábado",
    price: "25.000 Kz",
    features: ["Fornecedores", "Logística", "Alfândega"],
    isAvailable: true,
  },
  {
    id: 4,
    slug: "inteligencia-artificial",
    title: "Inteligência Artificial",
    image: iaImg,
    mode: "Presencial",
    duration: "2 dias por curso",
    day: "Segunda a Sábado",
    price: "25.000 Kz",
    features: ["ChatGPT", "Automação", "Produtividade"],
    isAvailable: true,
  },
];