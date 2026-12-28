import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { NATIVE_CIGARETTE_FAQS, isCigaretteCategory } from "../app/lib/nativeCigaretteFaqs.ts";

const page = readFileSync("app/native-cigarettes-st-clair-west/page.tsx", "utf8");
const local = readFileSync("app/components/LocalIntentPage.tsx", "utf8");
const pack = readFileSync("app/components/NativeCigaretteSeoPackage.tsx", "utf8");
const sitemap = readFileSync("app/sitemap.ts", "utf8");
const footer = readFileSync("app/components/Footer.tsx", "utf8");
const home = readFileSync("app/page.tsx", "utf8");
const homeVisit = readFileSync("app/components/HomeVisitSection.tsx", "utf8");

test("native cigarettes landing keeps its URL, title source, h1 source, and canonical helper", () => {
  assert.match(page, /localMetadata\("\/native-cigarettes-st-clair-west","cigarettes"\)/);
  assert.match(page, /path="\/native-cigarettes-st-clair-west" kind="cigarettes"/);
  assert.match(local, /title:"Native Cigarettes in St Clair West"/);
  assert.match(local, /<h1>\{c\.title\}<\/h1>/);
  assert.match(local, /alternates:\{canonical:`\$\{STC\.base\}\$\{path\}`\}/);
});

test("additive SEO package loads live cigarette cards, walk-in copy, and five FAQs", () => {
  assert.equal(NATIVE_CIGARETTE_FAQS.length, 5);
  assert.equal(isCigaretteCategory("CIGARETTES"), true);
  assert.equal(isCigaretteCategory("CIGARETTE"), true);
  assert.equal(isCigaretteCategory("VAPE PENS"), false);
  assert.match(pack, /getLiveMenu/);
  assert.match(pack, /\/item\/\$\{item\.slug\}/);
  assert.match(pack, /\/items\/cigarettes/);
  assert.match(pack, /packs and cartons/i);
  assert.match(pack, /875 St Clair Ave W, Toronto, ON M6C 1C4/);
  assert.match(pack, /tel:\+14377832483/);
  assert.match(pack, /open 24 hours daily/i);
  assert.doesNotMatch(pack, /delivery is (now )?available|we deliver cigarettes/i);
  assert.match(local, /<details /);
  assert.match(local, /Native Cigarettes St Clair West/);
  assert.match(local, /"@type":"FAQPage"/);
  assert.match(local, /"@type":"BreadcrumbList"/);
});

test("sitemap, homepage, and footer keep the native cigarettes URL", () => {
  assert.match(sitemap, /\/native-cigarettes-st-clair-west`, lastModified: now, changeFrequency: "monthly", priority: 0\.9/);
  assert.match(footer, /href="\/native-cigarettes-st-clair-west"/);
  assert.match(homeVisit, /\/native-cigarettes-st-clair-west/);
  assert.match(home, /href="\/native-cigarettes-st-clair-west"/);
});
