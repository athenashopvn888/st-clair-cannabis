import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_SRL_HREF,
  HIDDEN_SRL_BANNER_CONFIG,
  SRL_STORE_IDS,
  resolveSixRedLeafBannerConfig,
} from "../app/lib/sixRedLeafBannerConfig.ts";

const hook = readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const banner = readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const navbar = readFileSync("app/components/Navbar.tsx", "utf8");
const gbp = readFileSync("app/components/GBPLandingPage.tsx", "utf8");

test("banner stays hidden until the central switch explicitly enables it", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(HIDDEN_SRL_BANNER_CONFIG\)/);
  assert.match(hook, /setConfig\(HIDDEN_SRL_BANNER_CONFIG\)/);
  assert.doesNotMatch(hook, /visible:\s*true/);
  assert.match(banner, /if \(hidden \|\| !srl\.visible\) return null;/);
});

test("every public SRL placement still uses the shared banner component", () => {
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
  assert.match(gbp, /<SixRedLeafTopBanner \/>/);
  assert.deepEqual(SRL_STORE_IDS, ["STC", "STC01", "st-clair-cannabis"]);
});

test("successful explicit enable shows the banner and keeps href and image overrides", () => {
  const shown = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: [],
      href: "https://sixredleaf.com/custom",
      desktop_image: "https://cdn.example/desktop.webp",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");

  const fallbacks = resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]);
  assert.equal(fallbacks.visible, true);
  assert.equal(fallbacks.href, DEFAULT_SRL_HREF);
  assert.equal(fallbacks.desktopImage, null);
  assert.equal(fallbacks.mobileImage, null);
});

test("off, missing, malformed, or store-disabled config stays hidden", () => {
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig({ enabled: true }).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ href: DEFAULT_SRL_HREF }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "STC01" }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["STC01"] }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["st-clair-cannabis"] }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["OTHER"] }]).visible,
    true,
  );
});
