import { useState, useEffect } from "react";
import { Copy, Check, Lock } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const PaywallOverlay = () => {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const pixKey = "61844073335";

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 30000);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    toast.success("Chave PIX copiada!");
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring", damping: 20 }}
            className="bg-card rounded-2xl shadow-2xl max-w-md w-full p-8 text-center space-y-5"
          >
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
                <Lock className="w-7 h-7 text-destructive" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-display font-semibold text-foreground">
                Acesso Bloqueado
              </h2>
              <p className="text-muted-foreground text-sm font-body leading-relaxed">
                Para continuar acessando todo o conteúdo exclusivo de receitas e tutoriais, é necessário realizar o pagamento via PIX.
              </p>
            </div>

            <div className="bg-muted rounded-xl p-5 space-y-3">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-body">Nome</p>
                <p className="text-sm font-semibold text-foreground font-body">Francisca K Oliveira</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-body">Chave PIX (CPF)</p>
                <p className="font-mono tracking-wider text-foreground">{pixKey}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-body">Valor</p>
                <p className="text-2xl font-bold text-primary font-display">R$ 14,90</p>
              </div>
            </div>

            <button
              onClick={handleCopy}
              className={`w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-body font-semibold text-sm transition-all duration-300 ${
                copied
                  ? "bg-green-600 text-white shadow-lg shadow-green-600/30"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Chave PIX Copiada!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copiar Chave PIX
                </>
              )}
            </button>

            <p className="text-xs text-muted-foreground font-body leading-relaxed">
              Após enviar o comprovante, seu acesso será liberado automaticamente em até 2 minutos.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaywallOverlay;
