import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";

// Decorative Cross Component
const FloatingCross = ({ className }: { className?: string }) => (
  <svg
    className={`absolute text-sky-300 opacity-40 ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11 20V13H6V11H11V4H13V11H18V13H13V20H11Z" />
  </svg>
);

const pdfs = [
  {
    title: "Terço Tradicional - Receita Completa",
    desc: "PDF com passo a passo detalhado e lista de materiais",
    link: "https://drive.google.com/uc?export=download&id=1KFcQ0BfeMNH6KXhkwb1jHaj9TUBxb9-D"
  },
  {
    title: "Terço Infantil - Guia Ilustrado",
    desc: "Receita com fotos e dicas para iniciantes",
    link: "https://drive.google.com/uc?export=download&id=1LIQPkgmAEucX2P24wYtK_ua5W72dWOT1"
  },
  {
    title: "Terço de Noiva - Modelo Elegante",
    desc: "PDF exclusivo com técnicas avançadas",
    link: "https://drive.google.com/uc?export=download&id=1S7yK0d-PtrYfRj-R-4G41fpxKGqtsY4k"
  },
  {
    title: "Terço Devocional - Apostila",
    desc: "Material completo com orações e instruções",
    link: "https://drive.google.com/file/d/1aqd9Fk_iNRECxaJE_mrR3W331e8MQ-dt/view?usp=sharing"
  },
  {
    title: "Terço para Acampamento da Igreja",
    desc: "Receita prática e fácil para grupos",
    link: "https://drive.google.com/uc?export=download&id=1DgyEf--CInZ634K2XDcgLM6MQ-zGEF7U"
  },
  {
    title: "Terço Strap Celular",
    desc: "PDF com modelo moderno e versátil",
    link: "https://drive.google.com/uc?export=download&id=1OrNbhPyL_GWCTyssTamfzdVb_Ivu78r7"
  },
  {
    title: "Terço Pulseira",
    desc: "Receita compacta para usar no pulso",
    link: "https://drive.google.com/uc?export=download&id=1gvHU0X5DuD4eL3jP2-Jqvny7G2k9Vbr1"
  },
  {
    title: "Terço Com Nome",
    desc: "PDF personalizado com letras e contas",
    link: "https://drive.google.com/file/d/1FqX8ipwbNnTP1i3ot_dL7ZrncISofqFs/view?usp=sharing"
  },
  {
    title: "Terço Franciscano",
    desc: "Técnica tradicional do nó franciscano",
    link: "https://drive.google.com/file/d/1VGYZC5cAZljn7GrzuRRQEAXU9cEHvqP5/view?usp=sharing"
  },
  {
    title: "Terço Chaveiro",
    desc: "Modelo prático para carregar sempre",
    link: "https://drive.google.com/uc?export=download&id=14z-PPlOM_z7g25LW5o085rv7s92KwLF5"
  },
];

const PdfRecipesSection = () => {
  return (
    <section className="py-20 px-4 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingCross className="top-10 left-[10%] rotate-12 scale-75" />
        <FloatingCross className="top-24 right-[15%] -rotate-12 scale-100" />
        <FloatingCross className="bottom-20 left-[20%] rotate-45 scale-50" />
        <FloatingCross className="bottom-40 right-[10%] -rotate-45 scale-75" />
        <div className="absolute top-32 left-[30%] w-2 h-2 rounded-full bg-sky-300 opacity-40"></div>
        <div className="absolute top-16 right-[35%] w-3 h-3 rounded-full bg-sky-200 opacity-50"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[2px] w-12 bg-sky-400 rounded-full"></div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-800 tracking-tight uppercase">
            RECEITAS EM PDF DE TERÇOS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pdfs.map((pdf, i) => (
            <motion.a
              href={pdf.link}
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-3 sm:gap-5">
                <div className="bg-sky-50 p-3 sm:p-3.5 rounded-2xl group-hover:bg-sky-100 transition-colors shrink-0">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-sm sm:text-base mb-1 group-hover:text-sky-500 transition-colors line-clamp-2">
                    {pdf.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-body line-clamp-2">
                    {pdf.desc}
                  </p>
                </div>
              </div>
              <div className="text-sky-400 opacity-70 group-hover:opacity-100 transition-opacity ml-2 shrink-0">
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PdfRecipesSection;
