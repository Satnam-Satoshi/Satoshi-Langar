import styles from './QuantumFollowupFeature.module.css';

const story = '/conversations/specials/one-output-not-an-upgrade/';
export default function QuantumFollowupFeature() {
  return <section className={styles.feature} aria-labelledby="quantum-followup-title" id="latest-special">
    <div className={styles.copy}>
      <p className={styles.kicker}>New special · Quantum Desk · December 7, 2026</p>
      <h2 id="quantum-followup-title">One output.<br/><em>Not an upgrade.</em></h2>
      <p className={styles.dek}>A Litecoin experiment. A confirmed spend. What it proves—and what it does not change about ordinary wallet security.</p>
      <p className={styles.context}>Follow the transaction, then compare the ideas: Fallin’s experiment, Satoshi’s archives, Charlie Lee, Michael Saylor and Aztec’s LitVM outlook.</p>
      <a className={styles.read} href={story}>Read the new special <span aria-hidden="true">↗</span></a>
      <a className={styles.sources} href={`${story}#timeline`}>Explore the timeline and sources →</a>
    </div>
    <a className={styles.cover} href={story} aria-label="Read One Output. Not an Upgrade.">
      <img src="/magazine/one-output-not-an-upgrade/ltc-one-output-x.jpg" width="1200" height="630" fetchPriority="high" alt="One Output. Not an Upgrade. Litecoin experiment cover with three transaction checkpoints."/>
    </a>
  </section>;
}
