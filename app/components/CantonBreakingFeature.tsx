import styles from './CantonBreakingFeature.module.css';
export default function CantonBreakingFeature({compact=false}:{compact?:boolean}) {
 const link='/conversations/specials/litecoin-on-canton/';
 return <section id={compact?undefined:"breaking-canton"} className={`${styles.feature}${compact?` ${styles.compact}`:""}`} aria-label="December 15 Litecoin breaking special">
  <div><p className={styles.kicker}>December 15, 2026 · Breaking special</p>
   <h2>Litecoin on Canton.</h2>
   <p>Greywick’s cLTC launch opens a new route for Litecoin exposure. Follow the reserve claim, access rules and risks without confusing cLTC with native LTC.</p>
   <a href={link}>Read the breaking special ↗</a>
  </div>{!compact&&<a href={link} aria-label="Read Litecoin on Canton"><img src="/magazine/litecoin-on-canton/cover.jpg" alt="" width="1200" height="630"/></a>}
  {!compact&&<div className={styles.desk} aria-label="December 15 source-checked news desk">
   <article><p className={styles.kicker}>01 / Settlement</p><h3>cLTC on Canton</h3><p>Mainnet launch announced. Minting and redemption are credentialed.</p><a href="https://greywick.digital/cltc">Issuer details ↗</a></article>
   <article><p className={styles.kicker}>02 / Core</p><h3>Release candidate</h3><p>Operation Litecoin is a testing initiative, not stable release or activation.</p><a href="https://www.litvm.com/operation-litecoin">Testing programme ↗</a></article>
   <article><p className={styles.kicker}>03 / Institutions</p><h3>Holdings and flows</h3><p>Hashdex’s December 1 rebalance is separate from Canary’s holdings and net ETF flows.</p><a href="https://canaryetfs.com/ltcc/">Issuer holdings ↗</a></article>
  </div>}
 </section>;
}