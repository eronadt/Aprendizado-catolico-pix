import { motion } from "framer-motion";

const bonuses = [
  {
    id: "2HIywMhs7eg",
    title: "Como Precificar suas Peças",
    desc: "Planilha completa + guia simples para precificação.",
    duration: "2 aulas • 27 min",
  },
  {
    id: "IdpCbWQjRi8",
    title: "Como Tirar Fotos que Vendem",
    desc: "Luz, enquadramento e edição rápida.",
    duration: "1 aula • 5 min",
  },
  {
    id: "lxlPFel08Kk",
    title: "Embalagens",
    desc: "Como embalar e apresentar suas peças de forma profissional.",
    duration: "4 aulas • 50 min",
  },
];

const BonusSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-10">
          BÔNUS ESPECIAIS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bonuses.map((bonus, i) => (
            <motion.a
              key={bonus.id}
              href={`https://www.youtube.com/watch?v=${bonus.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${bonus.id}/mqdefault.jpg`}
                  alt={bonus.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-body font-bold">
                  Bônus
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-foreground mb-2">{bonus.title}</h3>
                <p className="text-sm text-muted-foreground font-body mb-3">{bonus.desc}</p>
                <p className="text-xs text-muted-foreground font-body">{bonus.duration}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
