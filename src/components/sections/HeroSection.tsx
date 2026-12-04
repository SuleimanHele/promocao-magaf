import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowRight, MapPin, Clock, CalendarDays, CalendarCheck, Gift, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courseSchedule } from "@/lib/magaf-content";

// Importação do logo
import logoMagaf from "@/assets/LOGO CENTRO MAGAF.png";

// Imagens da pasta src/assets/aula/
import formadorImg from "@/assets/aula/formador.webp";
import grupoCertificadosImg from "@/assets/aula/grupo-certificados.webp";
import sala1Img from "@/assets/aula/sala-1.webp";
import sala2Img from "@/assets/aula/sala-2.webp";
import sala3Img from "@/assets/aula/sala-3.webp";

const BACKGROUNDS = [
  { src: grupoCertificadosImg, alt: "Grupo de formandos com certificados" },
  { src: sala1Img, alt: "Sala de formação MAGAF" },
  { src: sala2Img, alt: "Sala de formação MAGAF" },
  { src: sala3Img, alt: "Sala de formação MAGAF" },
  { src: formadorImg, alt: "Formador da MAGAF" },
];

// Tipagem explícita com Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BACKGROUNDS.length);
    }, 5000); // 5 segundos por imagem

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0a0a0a] text-white"
      id="inicio"
      aria-labelledby="hero-title"
    >
      {/* Imagens de fundo do carrossel com AnimatePresence */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={BACKGROUNDS[current].src}
              alt={BACKGROUNDS[current].alt}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Overlay escuro para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40" />
      </div>

      {/* Grelha decorativa por cima das imagens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      {/* Conteúdo Animado */}
      <div className="site-container relative z-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
        >
          
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            
            {/* Logo MAGAF */}
            <motion.img 
              variants={itemVariants}
              src={logoMagaf} 
              alt="MAGAF - Centro de Formação Digital" 
              className="mx-auto mb-8 h-16 w-auto object-contain md:h-20" 
            />

            {/* Etiqueta de Promoção */}
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E10600]/30 bg-[#E10600]/10 px-4 py-1.5 text-sm font-semibold text-[#E10600] backdrop-blur-sm">
              <Gift className="h-4 w-4" />
              <span>Promoção de Natal</span>
            </motion.div>

            {/* Título Principal */}
            <motion.h1
              variants={itemVariants}
              id="hero-title"
              className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
            >
              Promoção de <br />
              <span className="flex items-center justify-center gap-3 text-[#E10600]">
                Natal <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                >
                  <Trees className="h-10 w-10 lg:h-14 lg:w-14" />
                </motion.div>
              </span>
            </motion.h1>

            {/* Subtexto */}
            <motion.p variants={itemVariants} className="mt-6 max-w-lg text-lg leading-relaxed text-white/90 md:text-xl">
              Neste Natal, invista em novas competências <br className="hidden md:block"/>
              para o seu negócio e para o <strong className="text-white font-bold">mercado de trabalho.</strong>
            </motion.p>

            {/* Botão */}
            <motion.div variants={itemVariants} className="mt-8 flex justify-center">
              <Button
                asChild
                className="rounded-lg bg-[#E10600] px-8 py-3 font-bold text-white shadow-[0_4px_14px_0_rgba(225,6,0,0.39)] transition hover:-translate-y-0.5 hover:bg-[#B80000] hover:shadow-[0_6px_20px_rgba(225,6,0,0.23)]"
              >
                <a href="#formacoes">
                  Conhecer as formações{" "}
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Indicadores do carrossel (desktop) */}
          <div className="hidden lg:flex lg:justify-end">
            <div className="flex flex-col items-end gap-3">
              {BACKGROUNDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir para imagem ${i + 1}`}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    i === current
                      ? "w-20 bg-[#E10600]"
                      : "w-12 bg-white/30 hover:bg-white/60"
                  )}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* BARRA DE INFORMAÇÕES Animada */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="mt-16 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md sm:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-between"
        >
          
          {/* 1. Duração */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E10600]/20 text-[#E10600]">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/50">Duração</p>
              <p className="font-bold text-white">
                {courseSchedule.durationDays} dias <span className="text-sm font-normal text-white/60">por curso</span>
              </p>
            </div>
          </div>

          <div className="hidden h-10 w-px bg-white/10 lg:block" />

          {/* 2. Local */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E10600]/20 text-[#E10600]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/50">Local</p>
              <p className="font-bold text-white">{courseSchedule.location}</p>
            </div>
          </div>

          <div className="hidden h-10 w-px bg-white/10 lg:block" />

          {/* 3. Horário */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E10600]/20 text-[#E10600]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/50">Horário</p>
              <p className="font-bold text-white">
                {courseSchedule.startTime} às {courseSchedule.endTime}
              </p>
            </div>
          </div>

          <div className="hidden h-10 w-px bg-white/10 lg:block" />

          {/* 4. Disponibilidade */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E10600]/20 text-[#E10600]">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/50">Aberto de</p>
              <p className="font-bold text-white">{courseSchedule.availableDays}</p>
            </div>
          </div>
          
        </motion.div>

        {/* Indicadores do carrossel (mobile) */}
        <div className="mt-8 flex justify-center gap-2 lg:hidden">
          {BACKGROUNDS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Ir para imagem ${i + 1}`}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === current ? "w-10 bg-[#E10600]" : "w-6 bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;