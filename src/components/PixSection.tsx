import { useState, useCallback } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const CROSS_SVG = (
  <svg viewBox="0 0 24 32" fill="currentColor" className="w-full h-full">
    <rect x="9" y="0" width="6" height="32" rx="1.5" />
    <rect x="2" y="8" width="20" height="6" rx="1.5" />
  </svg>
);

interface BurstItem {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
}

const PixSection = () => {
  const [copied, setCopied] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | null>("24,80");
  const pixKey = "61844073335";

  const values = ["24,80", "39,90", "59,90", "79,90"];

  const shouldShowDialog = () => {
    const lastShown = localStorage.getItem("pix_popup_last_shown");
    if (!lastShown) return true;
    const elapsed = Date.now() - parseInt(lastShown, 10);
    return elapsed > 30 * 60 * 1000; // 30 minutes
  };

  const [dialogOpen, setDialogOpen] = useState(() => shouldShowDialog());

  const handleDialogChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      localStorage.setItem("pix_popup_last_shown", Date.now().toString());
    }
  };

  const [burstItems, setBurstItems] = useState<BurstItem[]>([]);

  const spawnBurst = useCallback(() => {
    const items: BurstItem[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 0,
      y: 0,
      angle: (i * 45) + (Math.random() * 20 - 10),
      distance: 60 + Math.random() * 40,
      size: 12 + Math.random() * 8,
    }));
    setBurstItems(items);
    setTimeout(() => setBurstItems([]), 1000);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    spawnBurst();
    toast.success("Chave PIX copiada!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-base font-normal text-foreground">
              Apoie este projeto e contribua com os seguintes valores:
            </DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {values.map((val, i) => (
              <button
                key={val}
                onClick={() => setSelectedValue(val)}
                className={`text-sm transition-all ${
                  selectedValue === val
                    ? "text-primary text-lg font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                R$ {val}
              </button>
            ))}
          </div>
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 border border-primary/30 text-primary text-xs px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              ENVIADO POR GRATIDÃO
            </span>
          </div>
          <div className="space-y-1 text-center">
            <p className="text-muted-foreground text-sm">Chave PIX</p>
            <button
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-3 border border-primary/20 bg-primary/5 px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors"
            >
              <span className="font-mono tracking-wider text-foreground">{pixKey}</span>
              {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
            </button>
            <p className="text-muted-foreground text-xs">Clique para copiar</p>
          </div>
          <DialogDescription className="text-center text-xs text-muted-foreground">
            Clique em qualquer lugar para fechar
          </DialogDescription>
        </DialogContent>
      </Dialog>

      <section className="py-10 px-4 text-center bg-card relative">
        <div className="max-w-2xl mx-auto mb-6">
          <p className="text-foreground/80 font-display text-xl md:text-2xl italic tracking-wide">
            "Deixe aqui sua pequena contribuição, caso queira nos ajudar neste projeto de evangelização."
          </p>
        </div>
        <p className="text-muted-foreground text-sm mb-3 font-body">Chave PIX</p>
        <div className="relative inline-block">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-3 border border-border px-8 py-4 rounded-lg hover:bg-muted transition-colors font-body text-lg relative z-10"
          >
            <span className="font-mono tracking-wider text-foreground">{pixKey}</span>
            {copied ? <Check className="w-5 h-5 text-primary" /> : <Copy className="w-5 h-5 text-muted-foreground" />}
          </button>
          <AnimatePresence>
            {burstItems.map((item) => {
              const rad = (item.angle * Math.PI) / 180;
              const tx = Math.cos(rad) * item.distance;
              const ty = Math.sin(rad) * item.distance;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.7, x: 0, y: 0, scale: 1 }}
                  animate={{ opacity: 0, x: tx, y: ty, scale: 0.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute left-1/2 top-1/2 text-primary pointer-events-none"
                  style={{ width: item.size, height: item.size * 1.3, marginLeft: -item.size / 2, marginTop: -item.size / 2 }}
                >
                  {CROSS_SVG}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <p className="text-muted-foreground text-xs mt-2 font-body">Clique para copiar</p>
      </section>
    </>
  );
};

export default PixSection;
