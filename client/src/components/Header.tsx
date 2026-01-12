import { Layers } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5">
            <Layers className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">DeckDraft</span>
        </div>
      </div>
    </header>
  );
}
