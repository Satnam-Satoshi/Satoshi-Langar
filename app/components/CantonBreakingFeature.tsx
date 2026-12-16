import styles from './CantonBreakingFeature.module.css';
export default function CantonBreakingFeature({compact=false}:{compact?:boolean}) {
 const link='/conversations/specials/litecoin-on-canton/';
 return <section className={styles.feature} aria-label="December 15 Litecoin breaking special">
  <div><p className={styles.kicker}>December 15, 2026 · Breaking special</p>
   <h2>Litecoin on Canton.</h2>
   <p>Greywick’s cLTC launch opens a new route for Litecoin exposure. Follow the reserve claim, access rules and risks without confusing cLTC with native LTC.</p>
   <a href={link}>Read the breaking special ↗</a>
  </div>{!compact&&<a href={link} aria-label="Read Litecoin on Canton"><img src="/magazine/litecoin-on-canton/cover.jpg" alt="" width="1200" height="630"/></a>}
 </section>;
}