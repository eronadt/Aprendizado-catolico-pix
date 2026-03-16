import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  { id: "VtvKkbRXoEY", title: "Escolhendo Materiais" },
  { id: "pbb28Qt6di0", title: "Terço Infantil" },
  { id: "GL5CkSKpYh8", title: "Terço com Nome" },
  { id: "0Vr9FoN2L2U", title: "Terço sem Entremeio" },
  { id: "aIe9vsnyy0s", title: "Terço Trançado" },
  { id: "No-Lg7xahzg", title: "Terço Modelo Casal" },
  { id: "aMuyjh06fQ8", title: "Terço de Pérolas com Fio Nylon" },
  { id: "kFs1NkEGyts", title: "Técnica Nó Franciscano" },
  { id: "W5okZR8SQhk", title: "Terço para Noiva Contra Pinos" },
  { id: "8xafqNrwGj8", title: "Terço Devocional" },
  { id: "iakuZwByd6k", title: "Terço Pulseira" },
  { id: "MMJfVLtmZ0k", title: "Modelo para Carro" },
  { id: "fmT1grLrxaI", title: "Modelo de Lembrancinha" },
  { id: "l--F_27lM7U", title: "Modelo Chaveiro" },
  { id: "_PNl2uYoYfw", title: "Modelo Strap Celular" },
];

const VideoCard = ({ video, index }: { video: any; index: number }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="bg-card rounded-xl overflow-hidden border border-border shadow-md transition-all hover:shadow-lg flex flex-col"
    >
      <div 
        className="aspect-video relative overflow-hidden bg-slate-900 group cursor-pointer"
        onClick={() => setIsPlaying(true)}
      >
        {!isPlaying ? (
          <>
            <img
              src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                <Play className="w-5 h-5 text-sky-500 fill-sky-500 ml-1" />
              </div>
            </div>
          </>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      <div className="p-4 flex-grow bg-white">
        <h3 className="font-display font-semibold text-slate-800 line-clamp-2 leading-snug">
          {video.title}
        </h3>
      </div>
    </motion.div>
  );
};

const VideoTutorialsSection = () => {
  return (
    <section id="video-aulas" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="w-full">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-slate-800 tracking-tight leading-snug mb-3 uppercase text-center md:text-left">
              VÍDEOS AULAS DE SEPARAÇÃO DE MATERIAIS PARA CADA TIPO DE TERÇO
            </h2>
            <div className="h-[3px] w-20 bg-sky-400 rounded-full mx-auto md:mx-0"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTutorialsSection;
