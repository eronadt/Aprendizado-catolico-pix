import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const QuoteSection = () => {
  return (
    <section className="py-16 px-4 bg-muted/50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <blockquote className="text-xl md:text-2xl font-display italic text-foreground/80 mb-8 leading-relaxed">
          "Cada terço carrega mais do que contas e fios.
          <br />
          Ele carrega intenção, cuidado e fé."
        </blockquote>

        <h3 className="text-lg font-display font-semibold text-foreground mb-3">
          Diferencial do curso:
        </h3>
        <p className="text-muted-foreground font-body mb-8">
          Aqui você aprende não apenas a confeccionar terços, mas a entender o propósito por trás de cada peça.
        </p>
        <Link
          to="/receitas-tercos"
          className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-bold hover:opacity-90 transition-opacity"
        >
          Quero confeccionar terços com propósito
        </Link>
      </motion.div>
    </section>
  );
};

export default QuoteSection;
