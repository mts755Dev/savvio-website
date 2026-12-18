import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { breadcrumbGraph } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and account deletion instructions for Savvio.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy · Savvio",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Privacy Policy", "/privacy")} />
    <LegalPage
      title="Privacy Policy"
      updated="Last updated: September 11, 2026"
    >
      <h2>Overview</h2>
      <p>
        This Privacy Policy explains how Savvio (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, shares, and
        protects information when you use the Savvio mobile apps (iOS and Android) and related services
        (collectively, the &quot;Service&quot;).
      </p>
      <p>By creating an account or using the Service, you agree to this Policy. If you do not agree, please do not use Savvio.</p>

      <h2>1. Who we are</h2>
      <p>
        Savvio is a price-comparison and product-discovery app. Contact us about privacy at{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2>2. Information we collect</h2>
      <h3>2.1 Account information</h3>
      <ul>
        <li>Email address</li>
        <li>Name or display name you provide</li>
        <li>Authentication identifiers from Sign in with Apple or Google (if used)</li>
        <li>Account preferences such as selected country and theme</li>
        <li>Profile photo, if you choose to upload one</li>
      </ul>

      <h3>2.2 Search and product activity</h3>
      <ul>
        <li>Text search queries you enter</li>
        <li>Photos you capture or select for visual / photo search</li>
        <li>Search results metadata (product names, prices, retailers, timestamps)</li>
        <li>Watchlist items and price-check activity</li>
        <li>Captured price-history observations</li>
      </ul>

      <h3>2.3 Device and technical data</h3>
      <ul>
        <li>Device type, OS version, and app version</li>
        <li>Approximate location or country signals</li>
        <li>Diagnostic logs and crash information</li>
        <li>IP address and standard server request metadata</li>
      </ul>

      <h3>2.4 Subscription and purchase data</h3>
      <p>Purchases of Savvio Pro are processed by Apple or Google. We receive subscription status via RevenueCat. We do not receive your full payment card details.</p>

      <h3>2.5 Analytics</h3>
      <p>We use product analytics (Mixpanel) to understand feature usage. Events may be associated with your account identifier.</p>

      <h2>3. How we use information</h2>
      <ul>
        <li>Provide and improve search, comparison, watchlist, and history</li>
        <li>Identify products from images and return live retailer offers</li>
        <li>Enforce free-tier limits and Pro entitlements</li>
        <li>Prevent abuse and misuse of the Service</li>
        <li>Personalize experience and provide support</li>
        <li>Comply with law and enforce our Terms of Service</li>
      </ul>

      <h2>4. How photo search works</h2>
      <p>When you use Snap or Upload, the image is sent to our backend to identify the product and find matching offers. Do not upload images you are not allowed to share.</p>

      <h2>5. Third-party services</h2>
      <ul>
        <li>Supabase: auth, database, edge functions</li>
        <li>Product search services: identification and listings</li>
        <li>RevenueCat: subscription entitlements</li>
        <li>Apple App Store / Google Play: billing for Pro</li>
        <li>Mixpanel: product analytics</li>
      </ul>

      <h2>6. Sharing of information</h2>
      <p>We do not sell your personal information. We may share information with service providers, when required by law, or with your consent.</p>

      <h2>7. Data retention</h2>
      <p>
        We retain account and activity data while your account is active and as needed to operate the Service. Request deletion from Settings or{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2>8. Security</h2>
      <p>We use HTTPS, authenticated APIs, and access controls. No system is 100% secure.</p>

      <h2>9. Children&apos;s privacy</h2>
      <p>Savvio is not directed to children under 13 (or higher where required).</p>

      <h2>10. Your choices and rights</h2>
      <p>
        You may access, update, or delete account data in the app or by emailing{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2>11. Changes</h2>
      <p>We may update this Policy and will revise the &quot;Last updated&quot; date on this page.</p>

      <h2>12. Contact</h2>
      <p>
        Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <div className="legal-note" id="account-deletion">
        <h3>Account and Data Deletion Instructions</h3>
        <p>Users of Savvio have full control over their account and personal data. You can delete your account and all associated data at any time:</p>
        <p><strong>Option 1: In-App Instant Deletion</strong></p>
        <ol>
          <li>Open the Savvio app and sign in.</li>
          <li>Go to <strong>Settings</strong>.</li>
          <li>Scroll down to the <strong>Danger zone</strong>.</li>
          <li>Tap <strong>Delete account</strong>, then confirm with <strong>Delete forever</strong>.</li>
        </ol>
        <p>Your account, profile information, watchlist, search history, preferences, and uploaded avatar are deleted immediately from our active database and storage servers.</p>
        <p><strong>Option 2: Request Deletion via Email</strong></p>
        <p>
          If you have uninstalled the app or cannot log in, send an email to{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject{" "}
          <code>Request Account Deletion</code> from the email address registered with your Savvio account. We will process your deletion request within 30 days.
        </p>
        <p><strong>Data that is deleted:</strong></p>
        <ul>
          <li>Email address, display name, and authentication records</li>
          <li>Uploaded photos, product images, and avatar images</li>
          <li>Watchlists, price-alert history, and saved product items</li>
          <li>Search history and recent search queries</li>
          <li>App preferences (country, currency, theme)</li>
        </ul>
        <p><strong>Data retention and exceptions:</strong></p>
        <p>Aggregated, anonymized search analytics may be retained to monitor service reliability. Subscription purchase history is retained as necessary to comply with financial, tax, and legal accounting obligations.</p>
      </div>
    </LegalPage>
    </>
  );
}
