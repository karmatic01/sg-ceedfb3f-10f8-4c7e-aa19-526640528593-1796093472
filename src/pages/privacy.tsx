import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";

export default function PrivacyPage() {
  return (
    <>
      <SEO title="Privacy Policy - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            <h1 className="font-display font-bold text-4xl">Privacy Policy</h1>
            
            <div className="space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">1. Information We Collect</h2>
                <p>
                  We collect information you provide directly to us, including name, email address, and profile information when you create an account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">2. How We Use Information</h2>
                <p>
                  We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to monitor and analyze usage patterns.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">3. Information Sharing</h2>
                <p>
                  We do not share your personal information with third parties except as described in this policy or with your consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">4. Data Security</h2>
                <p>
                  We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">5. Your Rights</h2>
                <p>
                  You have the right to access, update, or delete your personal information at any time through your account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">6. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us through our support channels.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}