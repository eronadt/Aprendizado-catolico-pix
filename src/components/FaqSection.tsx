import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "O que é esta plataforma?",
    a: "Esta é uma plataforma de aprendizado dedicada à confecção artesanal de terços católicos, com vídeo aulas, receitas em PDF e bônus exclusivos.",
  },
  {
    q: "Os vídeos são gratuitos?",
    a: "Os vídeos estão disponíveis para membros da área exclusiva do curso Especial Aprendizado Católico.",
  },
  {
    q: "Preciso ter experiência prévia?",
    a: "Não! O curso atende desde iniciantes até avançados, com receitas classificadas por nível de dificuldade.",
  },
  {
    q: "Como faço para baixar as receitas em PDF?",
    a: "As receitas em PDF estão disponíveis na seção de receitas. Basta clicar no botão de download de cada receita.",
  },
  {
    q: "Posso vender os terços que eu fizer?",
    a: "Sim! Inclusive temos bônus sobre precificação e fotografia para ajudar você a vender suas peças.",
  },
  {
    q: "Quais materiais preciso para começar?",
    a: "Cada receita possui sua lista de materiais. Para iniciantes, recomendamos começar com contas simples, fio encerado e um crucifixo.",
  },
];

const FaqSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-center text-sm text-muted-foreground font-body uppercase tracking-widest mb-2">
          Perguntas Frequentes
        </p>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-10">FAQ</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-xl px-6"
            >
              <AccordionTrigger className="font-display text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
