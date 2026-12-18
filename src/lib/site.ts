export const SITE_URL = "https://savvio.binarywiz.com";
export const SITE_NAME = "Savvio";
export const SITE_TAGLINE = "Find the Best Price";
export const SITE_DESCRIPTION =
  "Savvio helps you find the best price. Search by text, snap, or upload, compare live retailer offers, get one clear Best Pick, and track deals on your watchlist.";
export const SUPPORT_EMAIL = "business@binarywiz.com";

export const APP_STORE_URL =
  "https://apps.apple.com/us/app/savvio-find-the-best-price/id6780478428";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=online.savvio.app";

export const faqs = [
  {
    question: "What is Savvio?",
    answer:
      "Savvio is a price-comparison app for iOS and Android. Search by text, snap a photo, or upload an image, compare live retailer offers, and get one Best Pick.",
  },
  {
    question: "How does Savvio choose a Best Pick?",
    answer:
      "Savvio scores listings on price, rating, review count, and seller trust. A confident Best Pick needs a score of 65 or higher with trusted ratings.",
  },
  {
    question: "Is Savvio free?",
    answer:
      "Yes. Free includes 5 text searches and 3 photo searches per day, and up to 3 watchlist items with price alerts. No credit card is required.",
  },
  {
    question: "How much is Savvio Pro?",
    answer:
      "Savvio Pro is $6.99 per month or $49.99 per year, billed only inside the app through Apple or Google In-App Purchase.",
  },
  {
    question: "Which countries does Savvio support?",
    answer:
      "Savvio supports 26 countries, including the United States, United Kingdom, Canada, Australia, India, Japan, and major European markets.",
  },
  {
    question: "How do I delete my Savvio account?",
    answer:
      "Open Savvio, go to Settings, scroll to Danger zone, tap Delete account, and confirm. You can also email business@binarywiz.com with the subject Request Account Deletion.",
  },
] as const;

export const screens = [
  { src: "/screens/02-photo-search.jpg", title: "Photo search", alt: "Photo search in Savvio" },
  { src: "/screens/03-text-search.jpg", title: "Text search", alt: "Text search in Savvio" },
  { src: "/screens/04-compare.jpg", title: "Compare offers", alt: "Compare retailer offers in Savvio" },
  { src: "/screens/05-top-picks.jpg", title: "Top picks", alt: "Top picks ranked in Savvio Pro" },
  { src: "/screens/06-score.jpg", title: "Score breakdown", alt: "Best Pick score breakdown in Savvio Pro" },
  { src: "/screens/07-watchlist.jpg", title: "Watchlist", alt: "Savvio watchlist" },
  { src: "/screens/08-history.jpg", title: "Price history", alt: "Price history chart in Savvio" },
  { src: "/screens/09-recheck.jpg", title: "Check now", alt: "Check now price recheck in Savvio" },
  { src: "/screens/10-local.jpg", title: "Local market", alt: "Country selection for local Savvio results" },
] as const;
