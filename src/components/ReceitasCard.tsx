import { motion } from "framer-motion";
import { BookOpen, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const ReceitasCard = () => {
  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-accent/50 border border-border rounded-2xl p-6 sm:p-8 md:p-10 text-center relative overflow-hidden"
      >
        <div className="flex items-center justify-center gap-2 text-primary text-xs sm:text-sm mb-4 font-body">
          <BookOpen className="w-4 h-4" />
          <span className="uppercase tracking-[0.1em] sm:tracking-widest font-semibold">Conteúdo Exclusivo</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          30 RECEITAS DE TERÇOS
        </h2>
        <p className="text-muted-foreground font-body text-sm sm:text-base mb-8 max-w-md mx-auto">
          Vídeo aulas completas com receitas exclusivas de confecção artesanal do iniciante ao avançado.
        </p>
        <Link
          to="/receitas-tercos"
          className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 md:px-8 py-4 rounded-lg font-body font-bold uppercase tracking-wider text-sm sm:text-base hover:opacity-90 transition-opacity w-full sm:w-auto"
        >
          ACESSAR 30 RECEITAS AGORA
          <ChevronRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </section>
  );
};

export default ReceitasCard;
