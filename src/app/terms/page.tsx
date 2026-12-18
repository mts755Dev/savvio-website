import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { breadcrumbGraph } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Savvio.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service · Savvio",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Terms of Service", "/terms")} />
    <LegalPage
      title="Terms of Service"
      updated="Last updated: September 11, 2026"
      subtitle="Please read carefully before using Savvio."
    >
      <h2>Overview</h2>
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of Savvio, including our iOS and Android apps. By creating an account or using Savvio, you agree to these Terms and our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>1. The Service</h2>
      <p>
        Savvio helps you search for products (by text or image), compare retailer offers, view scored recommendations (including a &quot;Best Pick&quot;), save items to a watchlist, and review related price history. We do not sell the physical products shown. Retailer links take you to third-party stores.
      </p>

      <h2>2. Eligibility and accounts</h2>
      <ul>
        <li>You must meet the minimum age required for app store accounts.</li>
        <li>Provide accurate account information and keep credentials secure.</li>
        <li>Do not create multiple accounts to bypass Free-tier limits.</li>
      </ul>

      <h2>3. Acceptable use</h2>
      <ul>
        <li>No scraping, automation, or bypassing quotas/security</li>
        <li>No unlawful or infringing uploads</li>
        <li>No illegal use of the Service</li>
      </ul>

      <h2>4. Free and Pro plans</h2>
      <p>
        Free accounts have limited daily searches and watchlist capacity. Savvio Pro unlocks higher limits and premium features. Pro is sold only via Apple In-App Purchase and/or Google Play Billing and may auto-renew unless canceled in your store settings.
      </p>

      <h2>5. Accuracy disclaimer</h2>
      <p>
        Prices and listings come from third parties and change frequently. Best Pick scores are algorithmic estimates, not guarantees or financial advice. Always confirm final terms on the retailer&apos;s site.
      </p>

      <h2>6. Intellectual property</h2>
      <p>Savvio branding and software are owned by us or our licensors. You receive a limited personal license to use the app as allowed by these Terms.</p>

      <h2>7. Privacy</h2>
      <p>
        See our <Link href="/privacy">Privacy Policy</Link> for how we handle personal information.
      </p>

      <h2>8. Disclaimer of warranties</h2>
      <p>THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE.&quot; TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>

      <h2>9. Limitation of liability</h2>
      <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, SAVVIO WILL NOT BE LIABLE FOR INDIRECT OR CONSEQUENTIAL DAMAGES. OUR TOTAL LIABILITY WILL NOT EXCEED THE GREATER OF AMOUNTS YOU PAID FOR PRO IN THE PRIOR 12 MONTHS OR USD $50, EXCEPT WHERE LAW FORBIDS LIMITATION.</p>

      <h2>10. Termination</h2>
      <p>You may stop using Savvio and delete your account anytime. We may suspend access for Terms violations.</p>

      <h2>11. Changes</h2>
      <p>We may update these Terms. Continued use after changes constitutes acceptance.</p>

      <h2>12. Contact</h2>
      <p>
        Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </LegalPage>
    </>
  );
}
