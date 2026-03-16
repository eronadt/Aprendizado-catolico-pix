import { useState, useRef } from "react";
import { Download, Calendar, Award } from "lucide-react";
import { toast } from "sonner";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const CertificateSection = () => {
  const [name, setName] = useState("");
  // Formata a data inicial com espaços conforme o design da imagem
  const today = new Date().toLocaleDateString("pt-BR").replace(/\//g, " / ");
  const [date, setDate] = useState(today);
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (!name.trim()) {
      toast.error("Por favor, digite seu nome completo.");
      return;
    }

    if (!certificateRef.current) return;

    try {
      setIsGenerating(true);
      toast.info("Gerando PDF, aguarde...", { duration: 2000 });
      
      const element = certificateRef.current;
      
      // html2canvas options to ensure high quality
      const canvas = await html2canvas(element, {
        scale: 4, // Higher scale for better definition
        useCORS: true,
        backgroundColor: "#FCFCFC", // Match the certificate background
      });

      const imgData = canvas.toDataURL("image/png");
      
      // Calculate aspect ratio for A4 landscape
      const pdf = new jsPDF("landscape", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      
      // We scale the image to fit the pdf page, with a slight margin
      const margin = 10; // 10mm margin
      const maxImgWidth = pdfWidth - (margin * 2);
      const maxImgHeight = pdfHeight - (margin * 2);
      const ratio = Math.min(maxImgWidth / imgWidth, maxImgHeight / imgHeight);
      
      const finalWidth = imgWidth * ratio;
      const finalHeight = imgHeight * ratio;
      
      const imgX = (pdfWidth - finalWidth) / 2;
      const imgY = (pdfHeight - finalHeight) / 2;
      
      pdf.addImage(imgData, "PNG", imgX, imgY, finalWidth, finalHeight);
      pdf.save("Certificado-Conclusao.pdf");
      
      toast.success("Certificado baixado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar o certificado.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-[#F8F9FA] min-h-screen font-sans">
      <div className="max-w-2xl mx-auto text-center mb-10 pt-4 md:pt-8">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 md:w-16 h-[2px] bg-[#D2AE6D]"></div>
          <Award className="w-6 h-6 md:w-8 md:h-8 text-[#D2AE6D]" />
          <div className="w-12 md:w-16 h-[2px] bg-[#D2AE6D]"></div>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-[#2A3647] mb-4 md:mb-6 tracking-tight">
          Certificado de Conclusão
        </h2>
        <p className="text-[#64748B] text-base md:text-xl max-w-lg mx-auto leading-relaxed font-body">
          Ao concluir o curso, você receberá um certificado digital elegante reconhecendo sua conquista.
        </p>
      </div>

      <div className="max-w-[800px] w-full bg-white rounded-xl shadow-sm border border-slate-200 mx-auto">
        
        {/* Top Area: Certificate Preview */}
        <div className="p-8 md:p-12">
          {/* Certificate Container to be captured */}
          <div 
            ref={certificateRef}
            className="relative bg-[#FCFCFC] mx-auto text-center border-[0.5px] border-transparent"
            style={{ 
              maxWidth: '700px', 
              aspectRatio: '1.414 / 1', // A proportion similar to A4
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            {/* Inner Border Frame (simulated with 4 corner lines) */}
            <div className="absolute inset-x-8 inset-y-8 border-[0.5px] border-transparent">
              {/* Top Left Corner */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-[1.5px] border-l-[1.5px] border-[#D2AE6D]"></div>
              {/* Top Right Corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-[1.5px] border-r-[1.5px] border-[#D2AE6D]"></div>
              {/* Bottom Left Corner */}
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[1.5px] border-l-[1.5px] border-[#D2AE6D]"></div>
              {/* Bottom Right Corner */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[1.5px] border-r-[1.5px] border-[#D2AE6D]"></div>
            </div>

            {/* Content inside the certificate */}
            <div className="relative z-10 px-12 pb-6">
              <h2 className="text-[10px] md:text-xs text-slate-500 uppercase tracking-[0.25em] mb-4 font-medium">
                Certificado de Conclusão
              </h2>
              
              <div className="w-16 h-[2px] bg-[#E5B55A] mx-auto mb-8"></div>
              
              <p className="text-sm md:text-base text-slate-500 mb-2 font-medium">
                Certificamos que
              </p>
              
              <h1 className="text-2xl md:text-4xl font-semibold text-[#374151] mb-2 leading-tight">
                {name || "Seu Nome Aqui"}
              </h1>
              
              <p className="text-sm md:text-base text-slate-500 mb-4 font-medium">
                concluiu com êxito o
              </p>
              
              <h3 className="text-lg md:text-2xl font-semibold text-[#D2AE6D] mb-4">
                Curso de Confecção de Terços
              </h3>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100"></div>

        {/* Bottom Area: Controls & Inputs */}
        <div className="p-8 md:p-12 max-w-[600px] mx-auto space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Digite seu nome completo:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-[#FCFCFC] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#75CAEB]/50 focus:border-[#75CAEB] transition-colors"
              placeholder="Maria da Silva"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Data de conclusão:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 bg-[#FCFCFC] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#75CAEB]/50 focus:border-[#75CAEB] transition-colors"
              />
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 bg-[#75CAEB] hover:bg-[#60B6E1] text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            <Download className="w-5 h-5" />
            {isGenerating ? "Gerando PDF..." : "Baixar Meu Certificado"}
          </button>
          
          <p className="text-center text-xs text-slate-500 mt-4">
            O certificado será gerado em PDF de alta qualidade
          </p>
        </div>

      </div>
    </section>
  );
};

export default CertificateSection;

