import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Zap, FileText, Layout, Palette, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PLAN_FEATURES = [
  "Unlimited presentations",
  "All conversion types (Word, PDF, Markdown, Mindmap)",
  "Custom background colors",
  "Speaker notes included",
  "Priority AI processing",
  "Download in PowerPoint format",
  "Premium templates",
  "Email support",
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const monthlyPrice = 6.99;
  const yearlyPrice = 72;
  const yearlySavings = Math.round((monthlyPrice * 12 - yearlyPrice) / (monthlyPrice * 12) * 100);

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
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="w-3 h-3 mr-1" />
                Simple Pricing
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                <span className="gradient-text">One Plan,</span>{" "}
                <span className="text-foreground">Unlimited Possibilities</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Get full access to all DeckDraft features. Transform any document into stunning presentations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-10"
            >
              <div className="flex justify-center mb-8">
                <Select value={billingCycle} onValueChange={(v) => setBillingCycle(v as "monthly" | "yearly")}>
                  <SelectTrigger className="w-48" data-testid="select-billing-cycle">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly" data-testid="option-monthly">Monthly Billing</SelectItem>
                    <SelectItem value="yearly" data-testid="option-yearly">
                      Yearly Billing (Save {yearlySavings}%)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Card className="max-w-md mx-auto border-2 border-primary shadow-xl">
                <CardHeader className="text-center pb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CardTitle className="text-2xl">Pro Plan</CardTitle>
                    {billingCycle === "yearly" && (
                      <Badge variant="success" className="text-xs">
                        Save {yearlySavings}%
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-extrabold gradient-text">
                      ${billingCycle === "monthly" ? monthlyPrice : (yearlyPrice / 12).toFixed(2)}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <CardDescription className="text-sm">
                      Billed ${yearlyPrice}/year
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {PLAN_FEATURES.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="/api/login">
                    <Button className="w-full gradient-bg border-0 h-12 text-base font-semibold" data-testid="button-get-started">
                      Get Started for Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Start with 3 free presentations. No credit card required.
                  </p>
                </CardContent>
              </Card>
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
                Everything You Need to <span className="gradient-text">Create</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                All features included in your Pro subscription
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Zap, title: "Lightning Fast", description: "Generate presentations in seconds" },
                { icon: FileText, title: "Multiple Formats", description: "Word, PDF, Markdown, and more" },
                { icon: Layout, title: "Pro Templates", description: "Access premium template designs" },
                { icon: Palette, title: "Custom Branding", description: "Your colors and style" },
                { icon: Download, title: "Easy Export", description: "Download as PowerPoint" },
                { icon: Sparkles, title: "AI-Powered", description: "Smart content generation" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full">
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

        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Ideas?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Join thousands of professionals creating stunning presentations
              </p>
              <Link href="/">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                  data-testid="button-try-free"
                >
                  Try DeckDraft Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>DeckDraft - Your Quick and Easy Slides Maker. The ChatGPT of Slides.</p>
        </div>
      </footer>
    </div>
  );
}
