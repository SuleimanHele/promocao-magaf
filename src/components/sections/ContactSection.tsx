import { motion, type Variants } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";
import { courseSchedule, magafContact } from "@/lib/magaf-content";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { Button } from "@/components/ui/button";

// Variantes para o container (efeito cascata)
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Variantes para os itens individuais
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const ContactSection = () => {
  return (
    <section
      className="bg-[#E10600] py-16 md:py-24 overflow-hidden scroll-mt-24"
      id="contactos"
      aria-labelledby="contact-title"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="site-container mx-auto max-w-4xl text-center"
      >
        
        {/* Título Animado */}
        <motion.h2
          variants={itemVariants}
          id="contact-title"
          className="text-3xl font-bold text-white md:text-4xl"
        >
          Fale com a equipa MAGAF.
        </motion.h2>
        
        {/* Subtítulo Animado */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-4 max-w-xl text-white/90"
        >
          Precisa de mais informações sobre as nossas formações? Estamos disponíveis para ajudar.
        </motion.p>

        {/* Botões de Ação Animados */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"
        >
          {/* Botão WhatsApp - Fundo Branco, Texto Verde */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <WhatsAppButton
              variant="whatsapp"
              size="lg"
              label="WhatsApp"
              className="!bg-white !text-[#25D366] !shadow-none hover:!bg-gray-100 w-full sm:w-auto"
            />
          </motion.div>

          {/* Botão Telefone */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Button
              asChild
              variant="outline"
              className="h-12 w-full rounded-full border-2 border-white bg-transparent px-8 font-semibold text-white transition-colors hover:bg-white hover:text-[#E10600] sm:w-auto"
            >
              <a href={`tel:${magafContact.phone}`}>
                <Phone className="mr-2 h-5 w-5" />
                {magafContact.displayPhone}
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Informações Essenciais Animadas */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-white/80 sm:flex-row sm:gap-8"
        >
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-white" />
            <span>{courseSchedule.location}</span>
          </div>
          
          <div className="hidden h-4 w-px bg-white/30 sm:block" />
          
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-white" />
            <span>Seg. a Sáb. · {courseSchedule.startTime} às {courseSchedule.endTime}</span>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default ContactSection;