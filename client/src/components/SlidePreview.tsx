import { motion } from "framer-motion";

interface Slide {
  title: string;
  layout: string;
  content: string[];
  notes: string;
}

interface SlidePreviewProps {
  slide: Slide;
  index: number;
  isActive?: boolean;
  onClick?: () => void;
}

export function SlidePreview({ slide, index, isActive, onClick }: SlidePreviewProps) {
  const isTitleSlide = slide.layout === "title";
  const isSectionSlide = slide.layout === "section";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`
        aspect-[16/9] rounded-lg overflow-hidden cursor-pointer
        border-2 transition-all shadow-lg
        ${isActive ? "border-primary ring-2 ring-primary/30" : "border-transparent hover:border-primary/50"}
      `}
      style={{ background: "linear-gradient(135deg, hsl(217, 91%, 45%) 0%, hsl(280, 70%, 45%) 100%)" }}
      data-testid={`slide-preview-${index}`}
    >
      <div className="w-full h-full p-4 sm:p-6 flex flex-col">
        {isTitleSlide ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-white font-bold text-sm sm:text-lg md:text-xl leading-tight">
              {slide.title}
            </h3>
          </div>
        ) : isSectionSlide ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-white font-bold text-sm sm:text-base md:text-lg">
              {slide.title}
            </h3>
            {slide.content.length > 0 && (
              <p className="text-white/70 text-xs sm:text-sm mt-2">{slide.content[0]}</p>
            )}
          </div>
        ) : (
          <>
            <h3 className="text-white font-semibold text-xs sm:text-sm md:text-base mb-2 sm:mb-3">
              {slide.title}
            </h3>
            <ul className="space-y-1 sm:space-y-1.5 flex-1 overflow-hidden">
              {slide.content.slice(0, 5).map((bullet, i) => (
                <li key={i} className="flex items-start gap-1.5 sm:gap-2 text-white/90">
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/80 mt-1 sm:mt-1.5 shrink-0" />
                  <span className="text-[8px] sm:text-[10px] md:text-xs leading-tight line-clamp-2">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="text-white/40 text-[8px] sm:text-[10px] text-right mt-auto pt-2">
          {index + 1}
        </div>
      </div>
    </motion.div>
  );
}

export function SlidePreviewLarge({ slide, index }: { slide: Slide; index: number }) {
  const isTitleSlide = slide.layout === "title";
  const isSectionSlide = slide.layout === "section";

  return (
    <div 
      className="aspect-[16/9] rounded-xl overflow-hidden shadow-2xl"
      style={{ background: "linear-gradient(135deg, hsl(217, 91%, 45%) 0%, hsl(280, 70%, 45%) 100%)" }}
    >
      <div className="w-full h-full p-8 sm:p-12 flex flex-col">
        {isTitleSlide ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-white font-bold text-2xl sm:text-4xl md:text-5xl leading-tight">
              {slide.title}
            </h3>
          </div>
        ) : isSectionSlide ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-white font-bold text-xl sm:text-3xl md:text-4xl">
              {slide.title}
            </h3>
            {slide.content.length > 0 && (
              <p className="text-white/70 text-base sm:text-lg mt-4">{slide.content[0]}</p>
            )}
          </div>
        ) : (
          <>
            <h3 className="text-white font-bold text-lg sm:text-2xl md:text-3xl mb-6">
              {slide.title}
            </h3>
            <ul className="space-y-3 sm:space-y-4 flex-1">
              {slide.content.slice(0, 5).map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-white/90">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white/80 mt-2 shrink-0" />
                  <span className="text-sm sm:text-base md:text-lg leading-relaxed">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="text-white/40 text-sm text-right mt-auto pt-4">
          Slide {index + 1}
        </div>
      </div>
    </div>
  );
}
