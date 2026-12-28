/** Visible FAQs and FAQPage JSON-LD for /native-cigarettes-st-clair-west share this list. */
export const NATIVE_CIGARETTE_FAQS = [
  {
    q: "Where is St Clair Cannabis?",
    a: "St Clair Cannabis is at 875 St Clair Ave W, Toronto, ON M6C 1C4.",
  },
  {
    q: "What hours are posted?",
    a: "The site posts Open 24 Hours. Check the homepage for a current temporary notice before travelling.",
  },
  {
    q: "Where do I check the current Native Cigarettes board?",
    a: "Use /items/cigarettes. Category and item pages are the current website board; this local guide does not reserve stock.",
  },
  {
    q: "Who can enter?",
    a: "Adults 19+ with valid government-issued photo ID.",
  },
  {
    q: "Are Native Cigarettes sold as packs and cartons for walk-in pickup in St Clair West?",
    a: "Yes. St Clair Cannabis sells cigarettes as packs and cartons only for in-store walk-in pickup at 875 St Clair Ave W, Toronto, ON M6C 1C4. Loose or single cigarettes are not sold. The walk-in counter is open 24 hours daily. Adults 19+ need valid photo ID. Check the live product cards on this page or /items/cigarettes for current names and prices from the store menu.",
  },
] as const;

export function isCigaretteCategory(category: string | undefined): boolean {
  const value = String(category || "").trim().toUpperCase();
  return value === "CIGARETTES" || value === "CIGARETTE";
}
