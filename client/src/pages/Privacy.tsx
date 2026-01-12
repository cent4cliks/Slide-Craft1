import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-white/80">
              Last updated: January 1, 2026
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4 prose prose-lg">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-6">
              DeckDraft ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you use our AI-powered presentation generation service.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Account Information:</strong> Email address, name, and profile information when you create an account.</li>
              <li><strong>Presentation Data:</strong> Topics, uploaded documents, and generated presentations.</li>
              <li><strong>Usage Data:</strong> How you interact with our service, including features used and time spent.</li>
              <li><strong>Device Information:</strong> Browser type, IP address, and device identifiers.</li>
              <li><strong>Cookies:</strong> We use cookies to track usage and provide a better experience.</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">We use your information to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Provide and improve our presentation generation service</li>
              <li>Process your presentation requests</li>
              <li>Send you service updates and communications</li>
              <li>Analyze usage patterns to improve our platform</li>
              <li>Ensure security and prevent fraud</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Sharing</h2>
            <p className="text-muted-foreground mb-6">
              We do not sell your personal data. We may share data with third-party service providers who help us operate our platform (such as cloud hosting and AI processing services). These providers are bound by confidentiality agreements.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We retain your data for as long as your account is active or as needed to provide services. Presentation data may be retained for up to 30 days after deletion for backup purposes. You may request deletion of your data at any time.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to data processing</li>
              <li>Export your data</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4">7. Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement industry-standard security measures to protect your data, including encryption in transit and at rest, secure authentication, and regular security audits.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4">8. Contact Us</h2>
            <p className="text-muted-foreground mb-6">
              If you have questions about this privacy policy, please contact us at privacy@deckdraft.org or through our Contact page.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
