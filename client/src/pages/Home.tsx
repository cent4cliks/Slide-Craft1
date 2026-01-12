import { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCreatePresentation, usePresentations, useDeletePresentation } from "@/hooks/use-presentations";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, AlertCircle, Sparkles, Clock, CheckCircle2, Trash2, RefreshCw, ArrowRight, Eye, Zap, FileText, Wand2, Layout, Palette, FileType, Brain, Code, LayoutTemplate, SlidersHorizontal, Paperclip, X, Info, LayoutGrid } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SUGGESTED_TOPICS = [
  "AI in Business Strategy",
  "Digital Marketing Trends 2025",
  "Startup Pitch Deck",
  "Climate Change Solutions",
  "Remote Work Best Practices",
];

const COLOR_PRESETS = [
  { name: "Ocean Blue", color: "#1e3a8a" },
  { name: "Purple", color: "#6b21a8" },
  { name: "Emerald", color: "#047857" },
  { name: "Rose", color: "#be123c" },
  { name: "Slate", color: "#334155" },
  { name: "Orange", color: "#c2410c" },
  { name: "Teal", color: "#0f766e" },
  { name: "Indigo", color: "#4338ca" },
  { name: "Amber", color: "#b45309" },
  { name: "Sky", color: "#0369a1" },
  { name: "Pink", color: "#be185d" },
  { name: "Dark", color: "#18181b" },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate professional presentations in seconds, not hours",
  },
  {
    icon: Wand2,
    title: "AI-Powered",
    description: "Smart content generation with consulting-grade quality",
  },
  {
    icon: Layout,
    title: "Beautiful Layouts",
    description: "Professionally designed slides with optimal structure",
  },
  {
    icon: Palette,
    title: "Custom Colors",
    description: "Choose your own background color for personalized slides",
  },
  {
    icon: FileText,
    title: "Speaker Notes",
    description: "Helpful notes included for confident presenting",
  },
  {
    icon: Download,
    title: "Easy Export",
    description: "Download as PowerPoint for editing or presenting",
  },
];

const STEPS = [
  {
    number: "1",
    title: "Enter Your Topic",
    description: "Type any topic, idea, or paste content. Our AI is ready to transform your ideas into stunning slides.",
  },
  {
    number: "2",
    title: "AI Creates Your Deck",
    description: "Watch as AI generates content, chooses layouts, and designs your presentation automatically.",
  },
  {
    number: "3",
    title: "Preview & Download",
    description: "Review your professional presentation, then download the PowerPoint file ready to present.",
  },
];

const CONVERSIONS = [
  {
    icon: FileType,
    title: "Word to Presentation",
    description: "Convert your existing Word documents into polished presentations.",
    badge: "Popular",
  },
  {
    icon: FileText,
    title: "PDF to Presentation",
    description: "Convert static PDF documents into dynamic, editable presentations.",
    badge: null,
  },
  {
    icon: Code,
    title: "Markdown to Presentation",
    description: "Transform lightweight Markdown syntax into visually appealing slides, ideal for developers and technical presenters.",
    badge: "Dev Favorite",
  },
  {
    icon: Brain,
    title: "Mindmap to Presentation",
    description: "Convert your brainstorming mind maps into structured, visually engaging presentations.",
    badge: null,
  },
  {
    icon: LayoutTemplate,
    title: "Template to Presentation",
    description: "Start with professionally designed templates and customize them to your needs.",
    badge: null,
  },
];

const SLIDE_COUNT_OPTIONS = [5, 8, 10, 12, 15];

const TEMPLATES = [
  { id: "default", name: "Classic Blue", colors: ["#1e3a8a", "#3b82f6"], preview: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)" },
  { id: "corporate", name: "Corporate", colors: ["#0f172a", "#334155"], preview: "linear-gradient(135deg, #0f172a 0%, #334155 100%)" },
  { id: "sunset", name: "Sunset", colors: ["#dc2626", "#f97316"], preview: "linear-gradient(135deg, #dc2626 0%, #f97316 100%)" },
  { id: "forest", name: "Forest", colors: ["#166534", "#22c55e"], preview: "linear-gradient(135deg, #166534 0%, #22c55e 100%)" },
  { id: "ocean", name: "Ocean", colors: ["#0e7490", "#06b6d4"], preview: "linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)" },
  { id: "lavender", name: "Lavender", colors: ["#7c3aed", "#a78bfa"], preview: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)" },
  { id: "midnight", name: "Midnight", colors: ["#18181b", "#3f3f46"], preview: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)" },
  { id: "rose", name: "Rose Garden", colors: ["#be185d", "#f472b6"], preview: "linear-gradient(135deg, #be185d 0%, #f472b6 100%)" },
  { id: "golden", name: "Golden Hour", colors: ["#b45309", "#fbbf24"], preview: "linear-gradient(135deg, #b45309 0%, #fbbf24 100%)" },
  { id: "minimal", name: "Minimal White", colors: ["#f8fafc", "#e2e8f0"], preview: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)" },
  { id: "neon", name: "Neon Night", colors: ["#0c0a09", "#6366f1"], preview: "linear-gradient(135deg, #0c0a09 0%, #6366f1 50%, #ec4899 100%)" },
  { id: "earth", name: "Earth Tones", colors: ["#78350f", "#a3a3a3"], preview: "linear-gradient(135deg, #78350f 0%, #a3a3a3 100%)" },
];

function ElapsedTimer({ createdAt }: { createdAt: string }) {
  const [elapsed, setElapsed] = useState("");

  useEffect(() => {
    const update = () => {
      setElapsed(formatDistanceToNow(new Date(createdAt), { addSuffix: false }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [createdAt]);

  return <span className="text-xs text-muted-foreground ml-2">({elapsed})</span>;
}

export default function Home() {
  const [topic, setTopic] = useState("");
  const [backgroundColor, setBackgroundColor] = useState("#1e3a8a");
  const [slideCount, setSlideCount] = useState(5);
  const [selectedTemplate, setSelectedTemplate] = useState("default");
  const [attachedFile, setAttachedFile] = useState<{ path: string; name: string } | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [showStickyButton, setShowStickyButton] = useState(false);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { mutate: createPresentation, isPending: isCreating } = useCreatePresentation();
  const { mutate: deletePresentation } = useDeletePresentation();
  const { data: presentations, isLoading: isLoadingList, refetch, isFetching } = usePresentations();

  const { data: usageData } = useQuery<{ allowed: boolean; remaining: number; limit: number; isLoggedIn: boolean }>({
    queryKey: ["/api/usage"],
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyButton(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDelete = (id: number) => {
    setDeletingId(id);
    deletePresentation(id, {
      onSettled: () => setDeletingId(null),
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [".pdf", ".jpeg", ".jpg", ".png", ".docx", ".txt"];
    const ext = file.name.toLowerCase().substring(file.name.lastIndexOf("."));
    if (!allowedTypes.includes(ext)) {
      toast({
        title: "Invalid file type",
        description: "Please upload PDF, JPEG, DOCX, or TXT files.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setAttachedFile({ path: data.filePath, name: file.name });
        toast({
          title: "File attached",
          description: `${file.name} will be used for context.`,
        });
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      toast({
        title: "Upload failed",
        description: "Could not attach the file. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    if (usageData && !usageData.allowed) {
      toast({
        title: "Free limit reached",
        description: "You've used all 3 free presentations. Upgrade to continue.",
        variant: "destructive",
      });
      return;
    }
    
    createPresentation(
      { 
        topic, 
        backgroundColor, 
        slideCount, 
        templateId: selectedTemplate,
        attachmentPath: attachedFile?.path 
      },
      {
        onSuccess: (data) => {
          setTopic("");
          setAttachedFile(null);
          navigate(`/presentation/${data.id}`);
        },
      }
    );
  };

  const handleSuggestionClick = (suggestion: string) => {
    setTopic(suggestion);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="success" className="gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertCircle className="w-3 h-3" />
            Failed
          </Badge>
        );
      case "generating":
        return (
          <Badge variant="info" className="gap-1 animate-pulse">
            <Sparkles className="w-3 h-3" />
            Generating
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </Badge>
        );
    }
  };

  const getStatusWithTimer = (status: string, createdAt: string | Date | null) => {
    const badge = getStatusBadge(status);
    if ((status === "pending" || status === "generating") && createdAt) {
      const dateStr = typeof createdAt === 'string' ? createdAt : createdAt.toISOString();
      return (
        <div className="flex items-center">
          {badge}
          <ElapsedTimer createdAt={dateStr} />
        </div>
      );
    }
    return badge;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 sm:py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                <span className="gradient-text">Professional AI</span>
                <br />
                <span className="text-foreground">Presentation Maker</span>
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-primary font-semibold">
                Your Quick and Easy Slides Maker
              </p>
              <p className="mt-2 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                The ChatGPT of Slides. Transform any topic into a polished presentation in seconds.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-10"
            >
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-4 sm:p-6">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpeg,.jpg,.png,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                    data-testid="input-file-upload"
                  />
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Input
                        placeholder="Enter any topic to create a presentation..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="flex-1 h-14 text-base border-2 focus-visible:ring-0 focus-visible:border-primary"
                        disabled={isCreating}
                        data-testid="input-topic"
                      />
                      
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            type="button"
                            variant="outline" 
                            className="h-14 px-3 gap-1 text-sm"
                            data-testid="button-slide-count"
                          >
                            <SlidersHorizontal className="w-4 h-4" />
                            {slideCount}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-48 p-3" align="center">
                          <div className="space-y-2">
                            <p className="text-sm font-medium">Number of Slides</p>
                            <div className="flex flex-wrap gap-2">
                              {SLIDE_COUNT_OPTIONS.map((count) => (
                                <button
                                  key={count}
                                  type="button"
                                  onClick={() => setSlideCount(count)}
                                  className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                                    slideCount === count 
                                      ? "bg-primary text-primary-foreground" 
                                      : "bg-secondary hover:bg-secondary/80"
                                  }`}
                                  data-testid={`button-slides-${count}`}
                                >
                                  {count}
                                </button>
                              ))}
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>

                      <Button 
                        type="button"
                        variant="outline" 
                        className="h-14 px-3 gap-1 text-sm"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        data-testid="button-attach-document"
                      >
                        {isUploading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Paperclip className="w-4 h-4" />
                        )}
                        {attachedFile ? (
                          <span className="max-w-20 truncate">{attachedFile.name}</span>
                        ) : (
                          "Attach"
                        )}
                        {attachedFile && (
                          <X 
                            className="w-3 h-3 ml-1 hover:text-destructive" 
                            onClick={(e) => {
                              e.stopPropagation();
                              setAttachedFile(null);
                            }}
                          />
                        )}
                      </Button>

                      <Dialog open={templateDialogOpen} onOpenChange={setTemplateDialogOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            type="button"
                            variant="outline" 
                            className="h-14 px-3 gap-1 text-sm"
                            data-testid="button-templates"
                          >
                            <LayoutGrid className="w-4 h-4" />
                            <div 
                              className="w-5 h-3 rounded-sm border"
                              style={{ background: TEMPLATES.find(t => t.id === selectedTemplate)?.preview }}
                            />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-xl">
                          <DialogHeader>
                            <DialogTitle>Choose a Template</DialogTitle>
                          </DialogHeader>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                            {TEMPLATES.map((template) => (
                              <button
                                key={template.id}
                                type="button"
                                onClick={() => {
                                  setSelectedTemplate(template.id);
                                  setBackgroundColor(template.colors[0]);
                                  setTemplateDialogOpen(false);
                                }}
                                className={`group relative rounded-lg overflow-hidden transition-all ${
                                  selectedTemplate === template.id 
                                    ? "ring-2 ring-primary ring-offset-2" 
                                    : "hover:ring-2 hover:ring-muted-foreground/30"
                                }`}
                                data-testid={`button-template-${template.id}`}
                              >
                                <div 
                                  className="aspect-video rounded-lg"
                                  style={{ background: template.preview }}
                                />
                                <p className="text-xs font-medium text-center py-1.5">{template.name}</p>
                              </button>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            type="button"
                            variant="outline" 
                            className="h-14 px-4 gap-2"
                            data-testid="button-color-picker"
                          >
                            <div 
                              className="w-6 h-6 rounded-md border"
                              style={{ backgroundColor }}
                            />
                            <Palette className="w-4 h-4" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-3" align="end">
                          <div className="space-y-3">
                            <p className="text-sm font-medium">Slide Background Color</p>
                            <div className="grid grid-cols-6 gap-2">
                              {COLOR_PRESETS.map((preset) => (
                                <button
                                  key={preset.color}
                                  type="button"
                                  onClick={() => setBackgroundColor(preset.color)}
                                  className={`w-8 h-8 rounded-md border-2 transition-all ${
                                    backgroundColor === preset.color 
                                      ? "border-primary ring-2 ring-primary/30" 
                                      : "border-transparent hover:border-muted-foreground/30"
                                  }`}
                                  style={{ backgroundColor: preset.color }}
                                  title={preset.name}
                                  data-testid={`button-color-${preset.name.toLowerCase().replace(/\s+/g, '-')}`}
                                />
                              ))}
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="text-xs text-muted-foreground">Custom:</label>
                              <input
                                type="color"
                                value={backgroundColor}
                                onChange={(e) => setBackgroundColor(e.target.value)}
                                className="w-8 h-8 rounded cursor-pointer"
                                data-testid="input-custom-color"
                              />
                              <span className="text-xs font-mono text-muted-foreground">{backgroundColor}</span>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                      <Button 
                        type="submit" 
                        disabled={isCreating || !topic.trim() || (usageData && !usageData.allowed)}
                        size="lg"
                        className="h-14 px-8 text-base font-semibold gradient-bg border-0"
                        data-testid="button-generate"
                      >
                        {isCreating ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Creating...
                          </>
                        ) : (
                          <>
                            Generate
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 justify-center">
                      <span className="text-sm text-muted-foreground">Try:</span>
                      {SUGGESTED_TOPICS.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary/10 transition-colors"
                          data-testid={`button-suggestion-${suggestion.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {usageData && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 text-center"
                  data-testid="text-free-limit-notice"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20">
                    <Info className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      <span className="font-semibold text-primary">{usageData.remaining}</span> of {usageData.limit} free presentations remaining
                    </span>
                    {usageData.remaining === 0 && (
                      <Link href="/pricing">
                        <Button size="sm" variant="link" className="text-primary p-0 h-auto" data-testid="link-upgrade">
                          Upgrade
                        </Button>
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                From Idea to Presentation in <span className="gradient-text">3 Steps</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl gradient-bg text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Why Choose <span className="gradient-text">DeckDraft</span>?
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="w-3 h-3 mr-1" />
                Conversion Suite
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Transform <span className="gradient-text">Any Document</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Convert your existing documents into stunning presentations with just a few clicks.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONVERSIONS.map((conversion, index) => (
                <motion.div
                  key={conversion.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  data-testid={`card-conversion-${conversion.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <conversion.icon className="w-6 h-6 text-primary" />
                        </div>
                        {conversion.badge && (
                          <Badge variant="secondary" className="text-xs">
                            {conversion.badge}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2" data-testid={`text-conversion-title-${index}`}>{conversion.title}</h3>
                      <p className="text-muted-foreground text-sm" data-testid={`text-conversion-desc-${index}`}>{conversion.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {presentations && presentations.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex items-center justify-between mb-8 gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Your Presentations</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="gap-2"
                  data-testid="button-refresh"
                >
                  <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
                  Refresh
                </Button>
              </div>

              {isLoadingList ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <AnimatePresence initial={false}>
                    {presentations?.map((presentation) => (
                      <motion.div
                        key={presentation.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        data-testid={`card-presentation-${presentation.id}`}
                      >
                        <Card className="h-full hover:shadow-lg transition-shadow">
                          <CardContent className="p-5">
                            <div className="flex flex-col h-full">
                              <div className="flex-1">
                                <div className="flex items-start gap-2 mb-2">
                                  <div 
                                    className="w-4 h-4 rounded shrink-0 mt-1"
                                    style={{ backgroundColor: presentation.backgroundColor || "#1e3a8a" }}
                                  />
                                  <h4 className="font-semibold text-foreground line-clamp-2">
                                    {presentation.topic}
                                  </h4>
                                </div>
                                <p className="text-xs text-muted-foreground mb-3">
                                  {presentation.createdAt && format(new Date(presentation.createdAt), "MMM d, yyyy")}
                                </p>
                                {getStatusWithTimer(presentation.status, presentation.createdAt)}
                              </div>
                              
                              <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                                <Link href={`/presentation/${presentation.id}`} className="flex-1">
                                  <Button size="sm" className="w-full gap-2" data-testid={`link-view-${presentation.id}`}>
                                    <Eye className="w-4 h-4" />
                                    View
                                  </Button>
                                </Link>
                                {presentation.status === "completed" && presentation.filePath && (
                                  <a 
                                    href={presentation.filePath} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    data-testid={`link-download-${presentation.id}`}
                                  >
                                    <Button size="icon" variant="outline">
                                      <Download className="w-4 h-4" />
                                    </Button>
                                  </a>
                                )}
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      className="text-muted-foreground hover:text-destructive"
                                      data-testid={`button-delete-${presentation.id}`}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Presentation?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This will permanently delete "{presentation.topic}" and its file.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleDelete(presentation.id)}
                                        disabled={deletingId === presentation.id}
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        data-testid={`button-confirm-delete-${presentation.id}`}
                                      >
                                        {deletingId === presentation.id ? "Deleting..." : "Delete"}
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Create Your Presentation?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Join thousands of professionals who save hours with DeckDraft
              </p>
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>DeckDraft - Your Quick and Easy Slides Maker. The ChatGPT of Slides.</p>
        </div>
      </footer>

      <AnimatePresence>
        {showStickyButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              size="lg"
              className="gradient-bg border-0 shadow-xl font-semibold px-6"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-testid="button-sticky-get-started"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Get Started for Free
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
