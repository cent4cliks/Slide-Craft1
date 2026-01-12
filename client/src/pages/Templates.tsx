import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const TEMPLATES = [
  {
    id: 1,
    name: "Business Strategy",
    description: "Professional slides for business plans and strategy presentations",
    color: "from-blue-500 to-blue-700",
  },
  {
    id: 2,
    name: "Marketing Plan",
    description: "Eye-catching templates for marketing campaigns and reports",
    color: "from-purple-500 to-purple-700",
  },
  {
    id: 3,
    name: "Startup Pitch",
    description: "Investor-ready pitch deck templates for startups",
    color: "from-green-500 to-green-700",
  },
  {
    id: 4,
    name: "Education",
    description: "Clean and clear templates for educational content",
    color: "from-orange-500 to-orange-700",
  },
  {
    id: 5,
    name: "Technology",
    description: "Modern slides for tech presentations and product demos",
    color: "from-cyan-500 to-cyan-700",
  },
  {
    id: 6,
    name: "Creative",
    description: "Bold and creative templates for artistic presentations",
    color: "from-pink-500 to-pink-700",
  },
];

export default function Templates() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Templates</h1>
            <p className="text-muted-foreground">Choose a style for your next presentation</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className={`h-32 bg-gradient-to-br ${template.color} flex items-center justify-center`}>
                  <Sparkles className="w-12 h-12 text-white/50 group-hover:scale-110 transition-transform" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-foreground mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            All templates are automatically applied when you generate a presentation
          </p>
          <Link href="/">
            <Button className="gradient-bg border-0">
              <Sparkles className="w-4 h-4 mr-2" />
              Create New Presentation
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
