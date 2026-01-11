import { FileText, LayoutTemplate, Briefcase } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <LayoutTemplate className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-primary leading-none">
              AutoSlide
            </h1>
            <p className="text-xs text-muted-foreground font-medium tracking-wide">
              CONSULTING SUITE
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <div className="hidden md:flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
            <FileText className="w-4 h-4" />
            <span>Templates</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
            <Briefcase className="w-4 h-4" />
            <span>Workspace</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
