import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

// Usa a mesma thumbnail do video do youtube
const videoId = "ojWzCbdezVQ";
const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

const RezarTercoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-sky-300" />
          <svg className="w-5 h-5 text-sky-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor"/>
          </svg>
          <div className="w-12 h-[1px] bg-sky-300" />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-1 tracking-tight">
          Como Rezar o Terço:
        </h2>
        <h3 className="text-3xl md:text-4xl font-display font-bold text-sky-400 mb-6 tracking-tight">
          um guia prático e espiritual
        </h3>
        
        <p className="text-slate-500 font-body mb-10 text-lg">
          Aprenda passo a passo como rezar o terço com devoção e significado.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 aspect-video max-w-3xl mx-auto bg-slate-900 group cursor-pointer"
          onClick={() => setIsPlaying(true)}
        >
          {!isPlaying ? (
            <>
              {/* Thumbnail Image */}
              <img 
                src={thumbnailUrl} 
                alt="Como rezar o terço" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
              />
              
              {/* Video Overlay & Play Button */}
              <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center transition-opacity group-hover:bg-black/30">
                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 text-amber-500 fill-amber-500 ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white text-sm font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                5-8 min
              </div>
            </>
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Como rezar o terço"
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl font-body italic font-medium mb-12"
        >
          <p className="text-slate-600 mb-1">
            "Cada terço carrega mais do que contas e fios.
          </p>
          <p className="text-sky-400">
            Ele carrega intenção, cuidado e fé."
          </p>
        </motion.div>

        {/* Course Differential Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-sky-100 p-6 md:p-8 text-left flex gap-6 items-start max-w-3xl mx-auto mb-12"
        >
          <div className="bg-sky-50 p-4 rounded-full text-sky-400 hidden sm:block">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
          <div>
            <h3 className="font-display font-bold text-slate-800 text-xl mb-2">
              Diferencial do curso:
            </h3>
            <p className="text-slate-500 font-body text-sm md:text-base leading-relaxed">
              Aqui você aprende não apenas a confeccionar terços, mas a entender o <span className="font-bold text-slate-700">propósito por trás de cada peça.</span>
            </p>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
        >
          <a href="#video-aulas" className="inline-flex items-center justify-center gap-2 bg-[#42bdf5] hover:bg-[#34aae0] text-white font-bold font-body px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_4px_14px_0_rgba(66,189,245,0.39)] hover:shadow-[0_6px_20px_rgba(66,189,245,0.23)] hover:-translate-y-1 transition-all text-sm sm:text-base md:text-lg w-full sm:w-auto">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            Quero confeccionar terços com propósito
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default RezarTercoSection;
