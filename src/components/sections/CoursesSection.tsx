import { motion, type Variants } from "framer-motion";
import { formations } from "@/components/data/formations";
import CourseCard from "@/components/sections/CourseCard";

// Tipagem explícita para evitar erros de inferência
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

const CoursesSection = () => {
  return (
    <section
      className="section-space bg-background scroll-mt-24"
      id="formacoes"
      aria-labelledby="courses-title"
    >
      <div className="site-container">
        {/* Título Animado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 
            id="courses-title" 
            className="mb-8 text-2xl font-bold text-[#0B0B0B] md:text-3xl"
          >
            Formações disponíveis
          </h2>
        </motion.div>

        {/* Grelha Animada */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {formations.map((course) => (
            <motion.div key={course.id} variants={itemVariants} className="h-full">
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;