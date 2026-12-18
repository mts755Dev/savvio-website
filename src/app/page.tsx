import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { homeGraph } from "@/lib/seo";
import {
  Bell,
  Camera,
  Check,
  Globe,
  Scale,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { APP_STORE_URL, PLAY_STORE_URL, faqs, screens } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const features = [
  {
    icon: Search,
    title: "Search",
    body: "Type a product name, snap a photo, or upload an image. Savvio identifies the product and pulls live listings.",
  },
  {
    icon: Sparkles,
    title: "Best Pick",
    body: "Listings are scored on price, rating, review count, and seller trust. A confident Best Pick needs 65+ with trusted ratings.",
  },
  {
    icon: Scale,
    title: "Compare stores",
    body: "See competing offers side by side, including price, rating, and delivery, instead of a single sponsored result.",
  },
  {
    icon: Bell,
    title: "Watch and recheck",
    body: "Save items, tap Check now, and review history so you can tell when a drop is real.",
  },
  {
    icon: Globe,
    title: "26 countries",
    body: "Choose your country for local prices and retailer offers in supported markets.",
  },
  {
    icon: Camera,
    title: "Free + Pro",
    body: "Start free with daily limits. Pro unlocks unlimited searches, watchlist, alerts, score breakdown, and full price history.",
  },
];

const steps = [
  {
    n: "01",
    title: "Search your way",
    body: "Type a name, snap a photo, or upload from your gallery.",
    src: "/screens/02-photo-search.jpg",
    alt: "Photo search in Savvio",
  },
  {
    n: "02",
    title: "Compare live offers",
    body: "Price, rating, and delivery sit side by side so the cheaper listing is obvious.",
    src: "/screens/04-compare.jpg",
    alt: "Compare retailer offers in Savvio",
  },
  {
    n: "03",
    title: "Buy the Best Pick",
    body: "Savvio scores the shortlist and names one Best Pick when the score is confident.",
    src: "/screens/05-top-picks.jpg",
    alt: "Top picks ranked in Savvio Pro",
  },
];

const freePerks = [
  "5 text searches and 3 photo searches per day",
  "Up to 3 watchlist items with price alerts",
  "Best Pick recommendations",
  "No credit card required",
];

const proPerks = [
  "Unlimited searches and watchlist",
  "Deep analysis and full price history",
  "Unlimited price alerts and cloud sync",
  "Cancel anytime in App Store / Play",
];

function StoreButtons({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        className={
          inverted
            ? "h-11 bg-background px-5 text-foreground hover:bg-background/90"
            : "h-11 px-5"
        }
        nativeButton={false}
        render={<a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" />}
      >
        App Store
      </Button>
      <Button
        variant="outline"
        className={
          inverted
            ? "h-11 border-background/20 bg-transparent px-5 text-background hover:bg-background/10 hover:text-background"
            : "h-11 px-5"
        }
        nativeButton={false}
        render={<a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" />}
      >
        Google Play
      </Button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.92_0.05_240),transparent_55%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
            <div>
              <Badge variant="secondary" className="mb-5 h-7 px-3 text-[0.72rem] tracking-[0.08em] uppercase">
                Find the Best Price
              </Badge>
              <h1 className="max-w-xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Compare live prices. Buy with a clear Best Pick.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                Search by text, snap a photo, or upload from your gallery. Savvio scores retailer
                offers on price, rating, reviews, and seller trust, then shows one Best Pick.
              </p>
              <div className="mt-8">
                <StoreButtons />
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["5 free text searches a day", "Snap or upload a photo", "Watchlist and price history"].map(
                  (item) => (
                    <Badge key={item} variant="outline" className="h-7 px-3 font-normal">
                      {item}
                    </Badge>
                  )
                )}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/screens/01-hero.jpg"
                alt="Savvio home screen — find the best price with search, snap, and upload"
                width={473}
                height={1024}
                priority
                className="h-auto w-[240px] rounded-[28px] shadow-[0_24px_60px_rgba(30,64,110,0.16)] sm:w-[270px]"
              />
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-white/70">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
            {[
              { k: "26", v: "countries with local results" },
              { k: "65+", v: "score needed for a Best Pick" },
              { k: "Free", v: "daily searches to start" },
            ].map((stat) => (
              <div key={stat.k} className="text-center sm:text-left">
                <p className="font-heading text-2xl font-semibold tracking-tight">{stat.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.v}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-sm font-medium tracking-[0.08em] text-primary uppercase">How it works</p>
          <h2 className="mt-3 max-w-lg font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            From search to Best Pick in three steps
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.n} className="flex flex-col items-center text-center">
                <Image
                  src={step.src}
                  alt={step.alt}
                  width={473}
                  height={1024}
                  className="h-auto w-[180px] rounded-[22px] shadow-[0_16px_40px_rgba(30,64,110,0.12)]"
                />
                <p className="mt-5 text-xs font-medium tracking-[0.14em] text-primary uppercase">
                  {step.n}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="border-y border-border/70 bg-white/70">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-sm font-medium tracking-[0.08em] text-primary uppercase">Features</p>
            <h2 className="mt-3 max-w-lg font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for a faster price check
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Home shows Trending this week and Price drops this week. Open any product for live store
              prices.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-background shadow-none">
                  <CardHeader>
                    <feature.icon className="mb-2 size-5 text-primary" />
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-[0.95rem] leading-6">
                      {feature.body}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="screens" className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-sm font-medium tracking-[0.08em] text-primary uppercase">In the app</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Every step, on screen
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Photo and text search, store comparison, Pro top picks and score breakdown, then
            watchlist, history, recheck, and local country results.
          </p>
          <div className="mt-10 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {screens.map((screen) => (
              <Card key={screen.src} className="w-[220px] bg-background shadow-none">
                <CardContent className="flex justify-center">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={473}
                    height={1024}
                    className="h-auto w-[180px] rounded-[22px] shadow-[0_16px_40px_rgba(30,64,110,0.12)]"
                  />
                </CardContent>
                <CardTitle className="px-(--card-spacing) text-center text-sm">{screen.title}</CardTitle>
              </Card>
            ))}
          </div>
        </section>

        <section id="pricing" className="border-y border-border/70 bg-white/70">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-sm font-medium tracking-[0.08em] text-primary uppercase">Pricing</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Start free. Upgrade in the app.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Subscriptions are purchased only inside the app via Apple or Google In-App Purchase.
            </p>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              <Card className="shadow-none">
                <CardHeader>
                  <Badge variant="outline">Free</Badge>
                  <CardTitle className="text-2xl">Everyday shopper</CardTitle>
                  <p className="font-heading text-4xl font-semibold tracking-tight">
                    $0 <span className="text-base font-medium text-muted-foreground">/ forever</span>
                  </p>
                  <CardDescription>Try Savvio on real purchases with daily free limits.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-2.5 text-sm text-muted-foreground">
                    {freePerks.map((perk) => (
                      <li key={perk} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-foreground text-background shadow-none ring-foreground">
                <CardHeader>
                  <Badge className="bg-background text-foreground">Pro</Badge>
                  <CardTitle className="text-2xl text-background">Power shopper</CardTitle>
                  <p className="font-heading text-4xl font-semibold tracking-tight">
                    $6.99 <span className="text-base font-medium text-background/70">/ month</span>
                  </p>
                  <p className="text-sm text-background/70">
                    or <span className="font-medium text-background">$49.99 / year</span>
                  </p>
                  <CardDescription className="text-background/70">
                    Save more. Every search, every time. Billed via Apple or Google In-App Purchase.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-2.5 text-sm text-background/75">
                    {proPerks.map((perk) => (
                      <li key={perk} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-background" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-border/70 bg-white/70">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <p className="text-sm font-medium tracking-[0.08em] text-primary uppercase">FAQ</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions people ask about Savvio
            </h2>
            <Accordion className="mt-8 gap-3" hiddenUntilFound>
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="rounded-xl bg-background px-5 not-last:border-b-0 ring-1 ring-foreground/10"
                >
                  <AccordionTrigger className="py-4 font-heading text-base hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="download" className="mx-auto max-w-6xl px-5 py-20">
          <div className="rounded-[2rem] bg-foreground px-6 py-14 text-center text-background">
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Ready to find the best price?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-background/70">
              Download Savvio and run your first search — text, snap, or upload.
            </p>
            <div className="mt-8 flex justify-center">
              <StoreButtons inverted />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
