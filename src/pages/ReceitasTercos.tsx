import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-rosary.jpg";
import FallingRosaries from "@/components/FallingRosaries";
import PaywallOverlay from "@/components/PaywallOverlay";

const recipes = [
  { title: "Receita de Terço Personalizado – Técnica TV Aparecida", desc: "Artesão José Lucas ensina a montar terços com cordão encerado, contrapino, entremeios e crucifixo.", level: "Intermediário", videoId: "gtoQLRslmFU" },
  { title: "Receita de Terço Completo – Passo a Passo do Ateliê", desc: "Todas as dicas e truques para confeccionar terços profissionais com fio encerado e nó reforçado.", level: "Intermediário", videoId: "Q5745kPEaws" },
  { title: "Receita de Terço de Mão com Cristais de Vidro 6mm", desc: "Modelo compacto e portátil usando cristais de vidro. Perfeito para viagens e uso diário.", level: "Iniciante", videoId: "VrbcR4iW-50" },
  { title: "Receita de Terço Simples Sem Entremeio da Salve Rainha", desc: "Técnica com nó franciscano e contas ABS 8mm. Acabamento limpo sem entremeio tradicional.", level: "Intermediário", videoId: "17n0x4HWK3A" },
  { title: "Receita de Terço com Cristal e Contrapino Metálico", desc: "Montagem elegante usando cristais e contrapino para fixação segura e acabamento profissional.", level: "Avançado", videoId: "Q8SGP6krT40" },
  { title: "Receita de Terço Personalizado com Letras e Nó Franciscano", desc: "Terço com nomes em contas de acrílico e letras de metal. Ideal para presentes únicos.", level: "Intermediário", videoId: "AS2ojOU8dXk" },
  { title: "Receita de Mini Terço Lembrancinha para Batizado", desc: "Mini terço delicado com pérolas 8mm e miçangas douradas 4mm. Perfeito para lembrancinhas.", level: "Iniciante", videoId: "mwb6usOT-V8" },
  { title: "Receita de Terço Personalizado para Presente – TV Aparecida", desc: "Artesã Thalita Caroline ensina método profissional com acabamento refinado para presentear.", level: "Intermediário", videoId: "grp8AV80a0Q" },
  { title: "Receita de Nó Franciscano em Escala Maior para Terço", desc: "Técnica do nó de frade ampliado para fácil visualização. Base essencial para qualquer terço.", level: "Iniciante", videoId: "w2vCWoo_0EM" },
  { title: "Receita de Terço com Nó de Frade – Método Simplificado", desc: "Jeito fácil de fazer o nó franciscano usando canudinho como guia. Para iniciantes.", level: "Iniciante", videoId: "_KR71h6sD9E" },
  { title: "Receita de Cruz com Nó Franciscano em Fio Náutico", desc: "Cruz decorativa feita com fio náutico, cetim ou algodão. Técnica para quaresma e proteção.", level: "Avançado", videoId: "e8kGxtI4v84" },
  { title: "Receita de Terço Nó Franciscano – Técnica Fernando Costa", desc: "Artesão Fernando Costa na TV Aparecida ensina confecção completa de terço com nó franciscano.", level: "Avançado", videoId: "hsB7soLQzlM" },
  { title: "Receita de Rosário Completo com Fio de Nylon Torcido", desc: "Rosário com 2,5m de nylon torcido branco, entremeio de resina e contas PVC 8mm verdes.", level: "Intermediário", videoId: "h6OSLv0UPE8" },
  { title: "Receita de Terço Pulseira – Transformar Terço em Acessório", desc: "Como adaptar um terço comum em pulseira elegante para uso no pulso. Prático e portátil.", level: "Iniciante", videoId: "lbk4_A46uXs" },
  { title: "Receita de Nó Franciscano Detalhado para Terços e Colares", desc: "Tutorial completo do nó franciscano com truques para terços, colares e chaveiros artesanais.", level: "Iniciante", videoId: "_fMy719LJto" },
  { title: "Receita de Terço com Kit de Montagem Pronto", desc: "Aprenda a montar terço usando kit de montagem completo. Ideal para quem está começando.", level: "Iniciante", videoId: "YJ9uDAB-z_o" },
  { title: "Receita de Oratório de Bolso para Carregar o Terço", desc: "Costura criativa para confeccionar oratório portátil de tecido. Leve seu terço para todos os lugares.", level: "Intermediário", videoId: "GXZIwCDBX_o" },
  { title: "Receita de Colar Terço com Pedras Naturais", desc: "Modelo estiloso combinando terço e colar. Usa pedras naturais variadas com acabamento fino.", level: "Avançado", videoId: "6-5-UsA7-0k" },
  { title: "Receita de Terço Dezena com Pérolas para Lembrancinha", desc: "Dezena rápida e fácil usando pérolas de 3mm e 4mm. Ideal para lembrancinhas de eventos.", level: "Iniciante", videoId: "mCtSB_Xa2sQ" },
  { title: "Receita de Terço de Linha Artesanal – Renda Extra", desc: "Aprenda a confeccionar terços artesanais de linha com técnica simples e materiais acessíveis.", level: "Iniciante", videoId: "Xrc1YPudroE" },
  { title: "Receita de Pulseira com Nó Franciscano e Pérolas", desc: "Pulseira elegante usando nó franciscano e pérolas. Técnica versátil para terços de pulso.", level: "Intermediário", videoId: "5TBsUcmnNS4" },
  { title: "Receita de Artigos Religiosos Artesanais – TV Pai Eterno", desc: "Mãe e filha ensinam técnicas profissionais de confecção de terços e artigos religiosos.", level: "Intermediário", videoId: "DKwCiWbQkr8" },
  { title: "Receita de Oratório Portátil de Tecido para Terço", desc: "Costura criativa para fazer oratório de bolsa. Leve seu terço protegido para qualquer lugar.", level: "Avançado", videoId: "ztv_mpD1Wy4" },
  { title: "Receita de Pulseira Terço com Miçangas e Medalha", desc: "Pulseira terço com fio de silicone, miçangas coloridas e medalha do Espírito Santo.", level: "Iniciante", videoId: "JtA6OyWSrzU" },
  { title: "Receita de Terço com Canudo e Agulha – Método Fácil", desc: "Técnica simplificada usando canudo plástico ou agulha para passar o fio nas contas.", level: "Iniciante", videoId: "Smv9F-CgxTc" },
  { title: "Receita de Pulseira de Cristal Balão para Terço", desc: "Montagem de pulseira com cristais balão e miçangas douradas.", level: "Avançado", videoId: "OTjHVo_ExeU" },
  { title: "Receita de Porta Terço Artesanal em Tecido", desc: "Costura criativa com gabarito para confeccionar porta terço decorativo e funcional.", level: "Intermediário", videoId: "NJlBdqjc2Bc" },
  { title: "Receita de Terço com Contrapino – Técnica Profissional", desc: "Aprenda a usar contrapinos na montagem de terços e semijoias.", level: "Avançado", videoId: "P4ovj_ZRRgU" },
  { title: "Receita de Nós de Laçada para Terços e Colares", desc: "Três tipos de nós de laçada macramê usando fio encerado.", level: "Intermediário", videoId: "MCvYip1U3MY" },
  { title: "Receita de Pulseira Macramê Ponto Serpente com Pérola", desc: "Pulseira macramê com ponto serpente e pérola central.", level: "Avançado", videoId: "nTkaIDXbLlE" },
];

const levelColor: Record<string, string> = {
  Iniciante: "bg-green-500",
  Intermediário: "bg-primary",
  Avançado: "bg-amber-600",
};

const ReceitasTercos = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background py-8 px-4 relative">
      <FallingRosaries />
      <div className="max-w-6xl mx-auto relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-body mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao início
        </Link>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-3">
          Receitas de Terços
        </h1>
        <p className="text-muted-foreground font-body mb-10 max-w-2xl">
          Aprenda diferentes receitas de terços, do básico ao profissional, e amplie suas habilidades na confecção artesanal.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
              className={`bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow ${recipe.videoId ? "cursor-pointer" : ""}`}
              onClick={() => recipe.videoId && setActiveVideo(recipe.videoId)}
            >
              <div className="aspect-video relative overflow-hidden group">
                <img
                  src={heroImg}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
                {recipe.videoId && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white fill-white" />
                  </div>
                )}
                <span className={`absolute top-3 right-3 text-primary-foreground text-xs px-3 py-1 rounded-full font-body font-bold ${levelColor[recipe.level]}`}>
                  {recipe.level}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-foreground mb-2 line-clamp-2">
                  {recipe.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body line-clamp-2">
                  {recipe.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Popup */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-10 right-0 text-white hover:text-primary transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <PaywallOverlay />
    </div>
  );
};

export default ReceitasTercos;
