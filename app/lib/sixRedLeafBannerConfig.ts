export const SRL_STORE_IDS: string[] = ["STC", "STC01", "st-clair-cannabis"];

export const DEFAULT_SRL_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: DEFAULT_SRL_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function resolveSixRedLeafBannerConfig(
  payload: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(payload) || payload.length === 0) return HIDDEN_SRL_BANNER_CONFIG;

  const row = payload[0];
  if (!isRecord(row) || row.enabled !== true) return HIDDEN_SRL_BANNER_CONFIG;

  if (row.disabled_stores != null && !Array.isArray(row.disabled_stores)) {
    return HIDDEN_SRL_BANNER_CONFIG;
  }

  const mine = new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
  const disabled = Array.isArray(row.disabled_stores)
    ? row.disabled_stores.map((s) => String(s).trim().toLowerCase())
    : [];
  if (disabled.some((s) => mine.has(s))) return HIDDEN_SRL_BANNER_CONFIG;

  return {
    visible: true,
    href: nonEmpty(row.href) ?? DEFAULT_SRL_HREF,
    desktopImage: nonEmpty(row.desktop_image),
    mobileImage: nonEmpty(row.mobile_image),
  };
}
