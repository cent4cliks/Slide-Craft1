import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export default function Cookies() {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("cookiePreferences");
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const savePreferences = () => {
    localStorage.setItem("cookiePreferences", JSON.stringify(preferences));
    toast({
      title: "Preferences saved",
      description: "Your cookie preferences have been updated.",
    });
  };

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem("cookiePreferences", JSON.stringify(allAccepted));
    toast({
      title: "All cookies accepted",
      description: "Your preferences have been saved.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Cookie Policy
            </h1>
            <p className="text-xl text-white/80">
              Last updated: January 1, 2026
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4">
            <div className="prose prose-lg mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">What Are Cookies?</h2>
              <p className="text-muted-foreground mb-6">
                Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and provide a better user experience.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">How We Use Cookies</h2>
              <p className="text-muted-foreground mb-6">
                DeckDraft uses cookies to provide essential functionality, analyze usage patterns, and improve our service. Below you can manage your cookie preferences.
              </p>
            </div>

            <Card className="mb-8" id="cookie-settings">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Cookie Settings</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">Necessary Cookies</h3>
                      <p className="text-sm text-muted-foreground">Required for the website to function. Cannot be disabled.</p>
                    </div>
                    <Switch checked={true} disabled data-testid="switch-necessary" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">Functional Cookies</h3>
                      <p className="text-sm text-muted-foreground">Remember your preferences and settings.</p>
                    </div>
                    <Switch 
                      checked={preferences.functional} 
                      onCheckedChange={(checked) => setPreferences(p => ({ ...p, functional: checked }))}
                      data-testid="switch-functional"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">Analytics Cookies</h3>
                      <p className="text-sm text-muted-foreground">Help us understand how visitors use our site.</p>
                    </div>
                    <Switch 
                      checked={preferences.analytics} 
                      onCheckedChange={(checked) => setPreferences(p => ({ ...p, analytics: checked }))}
                      data-testid="switch-analytics"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">Marketing Cookies</h3>
                      <p className="text-sm text-muted-foreground">Used to deliver relevant advertisements.</p>
                    </div>
                    <Switch 
                      checked={preferences.marketing} 
                      onCheckedChange={(checked) => setPreferences(p => ({ ...p, marketing: checked }))}
                      data-testid="switch-marketing"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button onClick={savePreferences} data-testid="button-save-cookies">
                    Save Preferences
                  </Button>
                  <Button variant="outline" onClick={acceptAll} data-testid="button-accept-all-cookies">
                    Accept All
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="prose prose-lg">
              <h2 className="text-2xl font-bold text-foreground mb-4">Types of Cookies We Use</h2>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">Necessary Cookies</h3>
              <p className="text-muted-foreground mb-4">
                These cookies are essential for the website to work properly. They enable core functionality like security, session management, and accessibility. You cannot opt out of these cookies.
              </p>

              <h3 className="text-lg font-semibold text-foreground mb-2">Functional Cookies</h3>
              <p className="text-muted-foreground mb-4">
                These cookies remember your choices and preferences, such as language settings and display preferences, to provide a more personalized experience.
              </p>

              <h3 className="text-lg font-semibold text-foreground mb-2">Analytics Cookies</h3>
              <p className="text-muted-foreground mb-4">
                These cookies collect information about how you use our website, such as which pages you visit most often. This data helps us improve our service.
              </p>

              <h3 className="text-lg font-semibold text-foreground mb-2">Marketing Cookies</h3>
              <p className="text-muted-foreground mb-4">
                These cookies are used to track visitors across websites to display relevant advertisements. They are set by third-party advertising partners.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Managing Cookies</h2>
              <p className="text-muted-foreground mb-6">
                You can manage cookies through your browser settings. Note that disabling certain cookies may affect your experience on our website. You can also use the settings panel above to manage your preferences on DeckDraft.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about our cookie policy, please contact us at privacy@deckdraft.org.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
