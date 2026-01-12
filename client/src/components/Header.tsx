import logoUrl from "@assets/logo.png";

export function Header() {
  return (
    <header className="bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
        <div className="flex items-center gap-2">
          <img src={logoUrl} alt="AutoSlide" className="h-8 w-auto" />
          <span className="text-xl font-bold tracking-tight">AutoSlide</span>
        </div>
      </div>
    </header>
  );
}
