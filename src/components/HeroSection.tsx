import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-rosary.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Terços artesanais católicos"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/50" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 py-16 w-full max-w-4xl mx-auto"
      >
        <p className="text-primary-foreground/80 tracking-[0.15em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 font-body">
          Bem-vinda à sua
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-primary-foreground mb-4 leading-tight">
          ÁREA DE MEMBROS
        </h1>
        <p className="text-primary-foreground/90 text-base sm:text-lg mb-1 font-body">
          Aprendizado Católico - Curso de Terços
        </p>
        <p className="text-primary-foreground/70 text-xs sm:text-sm mb-8 font-body">por Suzana Marinho</p>
        <Link
          to="/receitas-tercos"
          className="inline-flex items-center gap-2 border border-primary-foreground/40 text-primary-foreground px-6 py-3 rounded-full hover:bg-primary-foreground/10 transition-colors font-body"
        >
          <BookOpen className="w-4 h-4" />
          30 Receitas de Terços
        </Link>
      </motion.div>
    </section>
  );
};

export default HeroSection;
