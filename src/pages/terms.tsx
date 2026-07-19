import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";

export default function TermsPage() {
  return (
    <>
      <SEO title="Terms of Service - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            <h1 className="font-display font-bold text-4xl">Terms of Service</h1>
            
            <div className="space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using CurateHub, you accept and agree to be bound by the terms and provision of this agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">2. Use License</h2>
                <p>
                  Permission is granted to temporarily use CurateHub for personal, non-commercial purposes. This is the grant of a license, not a transfer of title.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">3. User Accounts</h2>
                <p>
                  You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">4. Content Guidelines</h2>
                <p>
                  Users must not submit content that is illegal, offensive, or infringes on intellectual property rights. CurateHub reserves the right to remove any content that violates these guidelines.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-3">5. Modifications</h2>
                <p>
                  CurateHub may revise these terms of service at any time without notice. By using this platform, you are agreeing to be bound by the current version of these terms.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}