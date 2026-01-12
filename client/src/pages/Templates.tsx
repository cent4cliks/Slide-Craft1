import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Sparkles, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TEMPLATES = [
  {
    id: "default",
    name: "Classic Blue",
    description: "Professional business template with clean blue gradients",
    preview: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
    category: "Business",
    popular: true,
  },
  {
    id: "corporate",
    name: "Corporate",
    description: "Sleek dark theme for executive presentations",
    preview: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    category: "Business",
    popular: false,
  },
  {
    id: "sunset",
    name: "Sunset",
    description: "Warm and energetic gradient for creative pitches",
    preview: "linear-gradient(135deg, #dc2626 0%, #f97316 100%)",
    category: "Creative",
    popular: true,
  },
  {
    id: "forest",
    name: "Forest",
    description: "Natural green tones for sustainability and growth themes",
    preview: "linear-gradient(135deg, #166534 0%, #22c55e 100%)",
    category: "Nature",
    popular: false,
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Cool teal palette for calm and trustworthy presentations",
    preview: "linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)",
    category: "Creative",
    popular: false,
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "Elegant purple gradient for modern and stylish slides",
    preview: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)",
    category: "Creative",
    popular: true,
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Dark and sophisticated theme for tech presentations",
    preview: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)",
    category: "Technology",
    popular: false,
  },
  {
    id: "rose",
    name: "Rose Garden",
    description: "Vibrant pink tones for bold and creative content",
    preview: "linear-gradient(135deg, #be185d 0%, #f472b6 100%)",
    category: "Creative",
    popular: false,
  },
  {
    id: "golden",
    name: "Golden Hour",
    description: "Warm amber gradients for inspiring presentations",
    preview: "linear-gradient(135deg, #b45309 0%, #fbbf24 100%)",
    category: "Creative",
    popular: false,
  },
  {
    id: "minimal",
    name: "Minimal White",
    description: "Clean white background with dark text for simplicity",
    preview: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    category: "Minimal",
    popular: true,
  },
  {
    id: "neon",
    name: "Neon Night",
    description: "Bold cyberpunk vibes for tech and gaming content",
    preview: "linear-gradient(135deg, #0c0a09 0%, #6366f1 50%, #ec4899 100%)",
    category: "Technology",
    popular: false,
  },
  {
    id: "earth",
    name: "Earth Tones",
    description: "Warm and grounded palette for organic presentations",
    preview: "linear-gradient(135deg, #78350f 0%, #a3a3a3 100%)",
    category: "Nature",
    popular: false,
  },
];

const CATEGORIES = ["All", "Business", "Creative", "Technology", "Nature", "Minimal"];

export default function Templates() {
  const [, navigate] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleSelectTemplate = (templateId: string) => {
    navigate(`/?template=${templateId}`);
  };

  const filteredTemplates = selectedCategory === "All" 
    ? TEMPLATES 
    : TEMPLATES.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Presentation Templates</h1>
            <p className="text-muted-foreground">Choose a 16:9 template style for your slides</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((category) => (
            <Badge 
              key={category}
              variant={selectedCategory === category ? "default" : "secondary"}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => setSelectedCategory(category)}
              data-testid={`badge-category-${category.toLowerCase()}`}
            >
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
          {filteredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              data-testid={`card-template-${template.id}`}
            >
              <Card 
                className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group hover:ring-2 hover:ring-primary/50"
                onClick={() => handleSelectTemplate(template.id)}
              >
                <div className="relative">
                  <div 
                    className="aspect-video flex items-center justify-center relative overflow-hidden"
                    style={{ background: template.preview }}
                  >
                    <div className="absolute inset-0 flex flex-col justify-center px-4">
                      <div 
                        className="w-3/4 h-2 rounded-full mb-2 opacity-30"
                        style={{ 
                          backgroundColor: template.id === 'minimal' ? '#1e293b' : 'white' 
                        }}
                      />
                      <div 
                        className="w-1/2 h-1.5 rounded-full opacity-20"
                        style={{ 
                          backgroundColor: template.id === 'minimal' ? '#1e293b' : 'white' 
                        }}
                      />
                      <div className="mt-4 space-y-1.5">
                        {[1, 2, 3].map((i) => (
                          <div 
                            key={i}
                            className="w-full h-1 rounded-full opacity-15"
                            style={{ 
                              backgroundColor: template.id === 'minimal' ? '#1e293b' : 'white',
                              width: `${90 - i * 15}%`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div className="absolute bottom-2 right-2">
                      <Badge variant="secondary" className="text-[10px] bg-black/30 text-white border-0">
                        16:9
                      </Badge>
                    </div>
                    
                    {template.popular && (
                      <div className="absolute top-2 left-2">
                        <Badge className="text-[10px] bg-primary text-primary-foreground">
                          Popular
                        </Badge>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Button size="sm" className="gradient-bg border-0">
                        <Check className="w-4 h-4 mr-1" />
                        Use Template
                      </Button>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground mb-1" data-testid={`text-template-name-${template.id}`}>
                        {template.name}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{template.description}</p>
                    </div>
                    <Badge variant="outline" className="text-[10px] shrink-0">
                      {template.category}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Templates are applied automatically when you generate a presentation
          </p>
          <Link href="/">
            <Button className="gradient-bg border-0" data-testid="button-create-new">
              <Sparkles className="w-4 h-4 mr-2" />
              Create New Presentation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
