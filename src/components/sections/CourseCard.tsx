import { Clock, MapPin, ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Formation } from "@/components/data/formations";
import { whatsappUrl, cn } from "@/lib/utils";

export function CourseCard({ course }: { course: Formation }) {
  const message = `Olá, MAGAF! Quero inscrever-me na formação de ${course.title}.`;
  const isComingSoon = course.isAvailable === false;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white transition-all duration-300",
        "border border-[#E5E5E5] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]",
        !isComingSoon &&
          "hover:-translate-y-2 hover:border-[#E10600]/30 hover:shadow-[0_20px_40px_-15px_rgba(225,6,0,0.25)]",
        isComingSoon && "opacity-60 cursor-not-allowed"
      )}
    >
      {/* Imagem */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B0B0B] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E10600]" />
          {isComingSoon ? "Em breve" : course.mode}
        </div>

        {!isComingSoon && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E10600] to-[#B80000] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
            <Flame className="h-3 w-3" />
            Promo
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-heading text-xl font-extrabold leading-tight text-white drop-shadow-lg">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex flex-wrap gap-2 text-xs text-[#4B4B4B]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-2.5 py-1">
            <Clock className="h-3.5 w-3.5 text-[#E10600]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-2.5 py-1">
            <MapPin className="h-3.5 w-3.5 text-[#E10600]" />
            {course.day}
          </span>
        </div>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {course.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="rounded-md border border-[#E5E5E5] bg-white px-2 py-1 text-[10px] font-medium text-[#4B4B4B]"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#4B4B4B]">
                Investimento
              </span>
              <span className="text-2xl font-black text-[#E10600]">
                {course.price}
              </span>
            </div>
          </div>

          {isComingSoon ? (
            <Button
              disabled
              className="w-full rounded-xl bg-[#E5E5E5] py-3 text-sm font-semibold text-[#4B4B4B] hover:bg-[#E5E5E5]"
            >
              Indisponível
            </Button>
          ) : (
            <Button
              asChild
              className={cn(
                // Layout
                "group/btn relative w-full overflow-hidden rounded-xl px-6 py-3 text-sm font-bold text-white",
                // Gradiente animado MAGAF
                "bg-gradient-to-r from-[#E10600] via-[#FF2D2D] to-[#E10600] bg-[length:200%_100%] bg-left",
                // Sombra vermelha
                "shadow-[0_8px_20px_-5px_rgba(225,6,0,0.5)]",
                // Hover
                "transition-all duration-500",
                "hover:-translate-y-0.5 hover:bg-right hover:shadow-[0_12px_25px_-5px_rgba(225,6,0,0.7)]",
                "active:translate-y-0"
              )}
            >
              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2"
              >
                {/* Brilho deslizante */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />

                <span className="relative flex items-center gap-2">
                  Inscrever-me
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default CourseCard;