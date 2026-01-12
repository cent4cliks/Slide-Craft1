import { useState } from "react";
import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { SlidePreview, SlidePreviewLarge } from "@/components/SlidePreview";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, ArrowLeft, ChevronLeft, ChevronRight, Clock, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import type { Presentation, PresentationStructure } from "@shared/schema";

interface Slide {
  title: string;
  layout: string;
  content: string[];
  notes: string;
}

export default function PresentationPage() {
  const [, params] = useRoute("/presentation/:id");
  const id = params?.id;
  const [activeSlide, setActiveSlide] = useState(0);

  const { data: presentation, isLoading } = useQuery<Presentation>({
    queryKey: ["/api/presentations", id],
    refetchInterval: (query) => {
      const data = query.state.data;
      if (data && (data.status === "pending" || data.status === "generating" || data.status === "planning")) {
        return 2000;
      }
      return false;
    },
  });

  const structure = presentation?.structure as PresentationStructure | null;
  const slides: Slide[] = (structure?.slides || []).map(s => ({
    title: s.title,
    layout: s.layout,
    content: s.content || [],
    notes: s.notes || "",
  }));
  const isGenerating = presentation?.status === "pending" || presentation?.status === "generating" || presentation?.status === "planning";
  const isCompleted = presentation?.status === "completed";
  const isFailed = presentation?.status === "failed";

  const getStatusBadge = () => {
    if (isCompleted) {
      return (
        <Badge variant="success" className="gap-1">
          <CheckCircle2 className="w-3 h-3" />
          Ready to Download
        </Badge>
      );
    }
    if (isFailed) {
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertCircle className="w-3 h-3" />
          Generation Failed
        </Badge>
      );
    }
    if (isGenerating) {
      return (
        <Badge variant="info" className="gap-1 animate-pulse">
          <Sparkles className="w-3 h-3" />
          Generating...
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="gap-1">
        <Clock className="w-3 h-3" />
        Pending
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!presentation) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-muted-foreground mb-4">Presentation not found</p>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-black">{presentation.topic}</h1>
              <div className="mt-1">{getStatusBadge()}</div>
            </div>
          </div>
          
          {isCompleted && presentation.filePath && (
            <a href={presentation.filePath} target="_blank" rel="noopener noreferrer" data-testid="link-download">
              <Button size="lg" className="gap-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80">
                <Download className="w-5 h-5" />
                Download PowerPoint
              </Button>
            </a>
          )}
        </div>

        {isGenerating && slides.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-lg text-muted-foreground">Creating your presentation...</p>
            <p className="text-sm text-muted-foreground mt-2">This usually takes 15-30 seconds</p>
          </div>
        ) : slides.length > 0 ? (
          <div className="grid lg:grid-cols-[1fr,300px] gap-6">
            <div>
              <SlidePreviewLarge slide={slides[activeSlide]} index={activeSlide} />
              
              <div className="flex items-center justify-between mt-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveSlide(Math.max(0, activeSlide - 1))}
                  disabled={activeSlide === 0}
                  data-testid="button-prev-slide"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Slide {activeSlide + 1} of {slides.length}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setActiveSlide(Math.min(slides.length - 1, activeSlide + 1))}
                  disabled={activeSlide === slides.length - 1}
                  data-testid="button-next-slide"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {slides[activeSlide]?.notes && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="text-sm font-semibold text-black mb-2">Speaker Notes</h4>
                  <p className="text-sm text-muted-foreground">{slides[activeSlide].notes}</p>
                </div>
              )}
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
              <h3 className="text-sm font-semibold text-black sticky top-0 bg-white py-2">All Slides</h3>
              {slides.map((slide, index) => (
                <SlidePreview
                  key={index}
                  slide={slide}
                  index={index}
                  isActive={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
        ) : isFailed ? (
          <div className="flex flex-col items-center justify-center py-20">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <p className="text-lg text-black font-semibold">Generation Failed</p>
            <p className="text-sm text-muted-foreground mt-2">Something went wrong. Please try again.</p>
            <Link href="/">
              <Button className="mt-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        ) : null}
      </main>
    </div>
  );
}
