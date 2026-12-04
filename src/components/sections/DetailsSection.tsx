import { CalendarCheck, CalendarDays, Clock3, MapPin } from "lucide-react";
import { courseSchedule } from "@/lib/magaf-content";

const DetailsSection = () => {
  return (
    <section
      className="details-section section-space bg-[#F9F9F9]"
      id="informacoes"
      aria-labelledby="details-title"
    >
      <div className="site-container">
        {/* Título simples */}
        <h2
          id="details-title"
          className="mb-8 text-center text-2xl font-bold text-[#0B0B0B] md:text-3xl"
        >
          Informações
        </h2>

        {/* Grelha de informações */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="group flex flex-col items-center rounded-2xl border border-[#E5E5E5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E10600]/30 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E10600]/10 text-[#E10600]">
              <CalendarDays aria-hidden="true" size={24} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4B4B]">
              Duração
            </span>
            <strong className="mt-1 text-lg font-bold text-[#0B0B0B]">
              {courseSchedule.durationDays} dias
            </strong>
            <small className="text-xs text-[#4B4B4B]">por curso</small>
          </article>

          <article className="group flex flex-col items-center rounded-2xl border border-[#E5E5E5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E10600]/30 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E10600]/10 text-[#E10600]">
              <MapPin aria-hidden="true" size={24} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4B4B]">
              Localização
            </span>
            <strong className="mt-1 text-lg font-bold text-[#0B0B0B]">
              {courseSchedule.location}
            </strong>
          </article>

          <article className="group flex flex-col items-center rounded-2xl border border-[#E5E5E5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E10600]/30 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E10600]/10 text-[#E10600]">
              <Clock3 aria-hidden="true" size={24} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4B4B]">
              Horário
            </span>
            <strong className="mt-1 text-lg font-bold text-[#0B0B0B]">
              {courseSchedule.startTime} às {courseSchedule.endTime}
            </strong>
          </article>

          <article className="group flex flex-col items-center rounded-2xl border border-[#E5E5E5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E10600]/30 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E10600]/10 text-[#E10600]">
              <CalendarCheck aria-hidden="true" size={24} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4B4B]">
              Disponibilidade
            </span>
            <strong className="mt-1 text-lg font-bold text-[#0B0B0B]">
              {courseSchedule.availableDays}
            </strong>
          </article>
        </div>
      </div>
    </section>
  );
};

export default DetailsSection;