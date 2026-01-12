import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    question: "What is DeckDraft?",
    answer: "DeckDraft is an AI-powered presentation generator that creates professional PowerPoint presentations from your topic ideas. Simply enter what you want to present, and our AI handles the content, structure, and design.",
  },
  {
    question: "How does the AI generate presentations?",
    answer: "Our AI uses a multi-agent architecture with specialized agents for planning, content creation, and quality assurance. The Planner Agent creates the outline, the Content Agent writes the text and speaker notes, and the QA Agent ensures everything meets professional standards.",
  },
  {
    question: "What formats can I download?",
    answer: "All presentations are generated in .pptx format, which is compatible with Microsoft PowerPoint, Google Slides, and other presentation software.",
  },
  {
    question: "How many free presentations can I create?",
    answer: "Anonymous users get 3 free presentations. When you sign up for a free account, you get 10 presentations per month with a monthly reset.",
  },
  {
    question: "Can I customize the presentation after it's generated?",
    answer: "Yes! Once you download the .pptx file, you can open it in PowerPoint or any compatible software and make any edits you like.",
  },
  {
    question: "What templates are available?",
    answer: "We offer 12 professionally designed templates including Classic Blue, Corporate, Sunset, Forest, Ocean, Lavender, Midnight, Rose Garden, Golden Hour, Minimal White, Neon Night, and Earth Tones.",
  },
  {
    question: "How long does it take to generate a presentation?",
    answer: "Most presentations are generated within 30-60 seconds, depending on the number of slides and complexity of the topic.",
  },
  {
    question: "Can I upload documents for context?",
    answer: "Yes! You can upload PDF, JPEG, DOCX, or TXT files up to 25MB to provide additional context for your presentation.",
  },
  {
    question: "Is my data secure?",
    answer: "We take data security seriously. Your presentations and uploaded documents are processed securely and we follow industry-standard security practices.",
  },
  {
    question: "How do I contact support?",
    answer: "You can reach us through our Contact page, email us at support@deckdraft.org, or use the live chat feature during business hours.",
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Find answers to common questions about DeckDraft.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4">
            <Accordion type="single" collapsible className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border rounded-lg px-6"
                  data-testid={`faq-item-${index}`}
                >
                  <AccordionTrigger className="text-left text-foreground font-medium py-4">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12 text-center p-8 bg-card rounded-lg border">
              <h2 className="text-xl font-bold text-foreground mb-2">Still have questions?</h2>
              <p className="text-muted-foreground mb-4">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <a href="/contact" className="text-primary hover:underline font-medium">
                Contact Support
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
