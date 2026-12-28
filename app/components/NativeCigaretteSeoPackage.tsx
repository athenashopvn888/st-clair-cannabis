import Link from "next/link";
import SafeImage from "./SafeImage";
import { getLiveMenu } from "../lib/liveMenu";
import { isCigaretteCategory } from "../lib/nativeCigaretteFaqs";
import styles from "./NativeCigaretteSeoPackage.module.css";

const ADDRESS = "875 St Clair Ave W, Toronto, ON M6C 1C4";
const PHONE_DISPLAY = "(437) 783-2483";
const PHONE_TEL = "tel:+14377832483";

function formatPrice(price: string | undefined): string {
  const value = String(price || "").trim();
  if (!value) return "";
  return value.startsWith("$") ? value : `$${value}`;
}

export default async function NativeCigaretteSeoPackage({
  showCigarettes,
}: {
  showCigarettes: boolean;
}) {
  const { items } = showCigarettes ? await getLiveMenu() : { items: [] };
  const cigarettes = items.filter((item) => isCigaretteCategory(item.category));

  return (
    <div className={styles.wrap}>
      <section className={styles.section} aria-labelledby="live-cigarettes-heading">
        <h2 id="live-cigarettes-heading">Live cigarette listings in St Clair West</h2>
        <p>
          Names, photos, and prices below come from the same live store menu that fills{" "}
          <Link href="/items/cigarettes">/items/cigarettes</Link>. Packs and cartons only.
          A listed item can sell before you arrive.
        </p>
        {cigarettes.length > 0 ? (
          <div className={styles.grid}>
            {cigarettes.map((item) => {
              const href = item.slug ? `/item/${item.slug}` : "/items/cigarettes";
              const price = formatPrice(item.price);
              return (
                <Link key={item.sku || item.slug || item.name} href={href} className={styles.card}>
                  <div className={styles.cardMedia}>
                    {item.image ? (
                      <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.cardImg} />
                    ) : (
                      <div className={styles.cardPlaceholder}>{item.name?.[0] || "C"}</div>
                    )}
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardName}>{item.name}</h3>
                    {price ? <p className={styles.cardPrice}>{price}</p> : null}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className={styles.fallback}>
            The live cigarette feed is empty or gated right now. Open the{" "}
            <Link href="/items/cigarettes">cigarette menu</Link> or call{" "}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> to confirm current packs and cartons.
          </p>
        )}
      </section>

      <section className={styles.section} aria-labelledby="packs-visit-heading">
        <h2 id="packs-visit-heading">Packs &amp; cartons + local walk-in details</h2>
        <p>
          St Clair Cannabis sells cigarettes strictly as packs and cartons. Loose or single
          cigarettes are not sold. Adults 19+ need valid photo ID.
        </p>
        <p>
          Walk in for in-store pickup at {ADDRESS}. Hours: open 24 hours daily. Call{" "}
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>. This St Clair West counter is walk-in only.
        </p>
      </section>
    </div>
  );
}
