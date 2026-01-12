import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Layers, Target, Users, Zap, Heart, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About DeckDraft
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              We're on a mission to make professional presentations accessible to everyone, powered by AI.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Target className="h-8 w-8 text-primary" />
                Our Mission
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                At DeckDraft, we believe that great ideas deserve great presentations. Our AI-powered platform transforms your concepts into professional, executive-ready PowerPoint presentations in seconds. No design skills required, no hours spent formatting slides.
              </p>

              <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Zap className="h-8 w-8 text-primary" />
                The Problem We Solve
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Creating presentations is time-consuming. Professionals spend an average of 8 hours per week on slide creation. DeckDraft cuts that down to minutes. Simply enter your topic, and our AI agents handle everything from content planning to slide design.
              </p>

              <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                Who We Serve
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card rounded-lg p-6 border">
                  <h3 className="font-semibold text-foreground mb-2">Business Professionals</h3>
                  <p className="text-muted-foreground">Create pitch decks, quarterly reports, and strategy presentations quickly.</p>
                </div>
                <div className="bg-card rounded-lg p-6 border">
                  <h3 className="font-semibold text-foreground mb-2">Educators & Students</h3>
                  <p className="text-muted-foreground">Develop engaging lectures, research presentations, and thesis defenses.</p>
                </div>
                <div className="bg-card rounded-lg p-6 border">
                  <h3 className="font-semibold text-foreground mb-2">Startups & Entrepreneurs</h3>
                  <p className="text-muted-foreground">Build investor-ready pitch decks and product demonstrations.</p>
                </div>
                <div className="bg-card rounded-lg p-6 border">
                  <h3 className="font-semibold text-foreground mb-2">Marketing Teams</h3>
                  <p className="text-muted-foreground">Generate campaign presentations and client proposals efficiently.</p>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Heart className="h-8 w-8 text-primary" />
                Our Values
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">Simplicity:</span>
                  <span className="text-muted-foreground">We believe powerful tools should be easy to use.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">Quality:</span>
                  <span className="text-muted-foreground">Every presentation should look professionally designed.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">Accessibility:</span>
                  <span className="text-muted-foreground">Great presentations should be available to everyone.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">Innovation:</span>
                  <span className="text-muted-foreground">We continuously improve our AI to deliver better results.</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Globe className="h-8 w-8 text-primary" />
                Join Us
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                DeckDraft is used by thousands of professionals worldwide. Start creating stunning presentations today and join our growing community of users who have transformed the way they work.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
