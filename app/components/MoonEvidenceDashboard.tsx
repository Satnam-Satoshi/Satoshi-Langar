import s from './MoonEvidenceDashboard.module.css';

import distribution from '../../content/research/litecoin-distribution-latest.json';
const holdings = distribution.sectors.map(x => ({name:x.name,value:x.current})).sort((a,b)=>b.value-a.value);
const reportedTotal = distribution.total;
const subtotal = holdings.reduce((total, category) => total + category.value, 0);
const number = (value: number) => value.toLocaleString('en-US');
const rails = [
  { asset: 'LTC', place: 'Native Litecoin', stage: 'Base-chain asset', note: 'Native LTC is not a claim on a separate issuer. Wallet and network checks still matter.', mark: 'native' },
  { asset: 'cbLTC', place: 'Base', stage: 'Issuer representation', note: 'Coinbase representation with its own custody, redemption and contract dependencies.', mark: 'base' },
  { asset: 'cLTC', place: 'Canton', stage: 'Live since December 15', note: 'Greywick cLTC is live on Canton mainnet. Minting and redemption require a bridge credential; independent reserve reconciliation and market depth remain unverified.', mark: 'canton' },
  { asset: 'zkLTC', place: 'LitVM / LiteForge', stage: 'Testnet', note: 'Test gas is not native LTC. Full V2 issuance and redemption availability requires release evidence.', mark: 'testOrbit' },
];

export default function MoonEvidenceDashboard() {
  return <section className={s.dashboard} aria-labelledby="moon-evidence-title">
    <header className={s.header}>
      <p className={s.eyebrow}>THE EVIDENCE PANEL / SOURCE-DATED OBSERVATIONS</p>
      <h2 id="moon-evidence-title">Big numbers.<br/><em>Precise boundaries.</em></h2>
      <p className={s.dek}>An inventory is not a flow. An address is not a person. A roadmap is not a launch.</p>
      <span className={s.edition}>05 / RESEARCH REVISION</span>
    </header>

    <section className={s.inventory} aria-labelledby="moon-inventory-title">
      <div className={s.sectionHead}><div><p className={s.eyebrow}>01 / THE HOLDINGS INVENTORY</p><h3 id="moon-inventory-title">Where the Register<br/>places the estimates.</h3></div><p className={s.sourceDate}>Dataset collected<br/><time dateTime={distribution.asOf}>{distribution.asOf}</time></p></div>
      <div className={s.totals}><div><span>Reported estimated inventory</span><strong>{number(reportedTotal)} <small>LTC</small></strong></div><div><span>Source records (including unknowns)</span><strong>{distribution.sourceRecordCount}</strong></div></div>
      <p className={s.warning}>Mixed-date records with possible custody overlap. Not a reconciled count of unique coins, unique beneficial owners, purchases or fund flows.</p>
      <div className={s.tableWrap}>
        <table className={s.chart}>
          <caption>Litecoin Register category estimates. Bars share a zero baseline and are scaled to the largest category, not Litecoin’s total supply.</caption>
          <thead><tr><th scope="col">Category</th><th scope="col">Relative scale</th><th scope="col">Estimated LTC</th></tr></thead>
          <tbody>{holdings.map((category, index) => <tr key={category.name}><th scope="row"><span className={s.rowNumber}>{String(index + 1).padStart(2, '0')}</span>{category.name}</th><td className={s.barCell}><span className={s.barTrack} aria-hidden="true"><span className={s.bar} style={{ width: `${category.value / holdings[0].value * 100}%` }}/></span></td><td className={s.value}>{number(category.value)}</td></tr>)}</tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Category subtotal</th><td className={s.value}>{number(subtotal)}</td></tr></tfoot>
        </table>
      </div>
      <p className={s.note}>The six categories sum to {number(subtotal)} LTC, matching the displayed total. Matching arithmetic does not remove overlap or reconcile underlying source dates, which retain their individual dates; missing numerical records remain unknown.</p>
      <a className={s.sourceLink} href="https://litecoinregister.com/">Inspect the Litecoin Register inventory ↗</a>
    </section>

    <section className={s.testnet} aria-labelledby="moon-testnet-title">
      <div className={s.sectionHead}><div><p className={s.eyebrow}>02 / EXPLORER COUNTERS</p><h3 id="moon-testnet-title">A testnet can count.<br/>We still ask what counts.</h3></div><span className={s.testnetTag}>LITEFORGE TESTNET</span></div>
      <div className={s.counterGrid}>
        <article className={s.counter}><span className={s.counterIndex}>A / TRANSACTIONS</span><strong>Not refreshed</strong><p>Open the source for its current testnet counter.</p></article>
        <article className={s.counter}><span className={s.counterIndex}>B / ADDRESSES</span><strong>Not refreshed</strong><p>Addresses are not distinct people.</p></article>
      </div>
      <p className={s.counterNote}>November 16 counters have been retired from this current panel. A fresh, timestamped explorer observation is required before displaying replacement totals.</p>
      <p className={s.counterNote}>These testnet totals do not establish organic demand, economic value, production adoption or comparable counting across the infrastructure migration.</p>
      <a className={s.sourceLink} href="https://explorer.testnet.liteforge.zeeve.net/api/v2/stats">Inspect the explorer statistics endpoint ↗</a>
    </section>

    <section className={s.readiness} aria-labelledby="moon-readiness-title">
      <div className={s.sectionHead}><div><p className={s.eyebrow}>03 / FOUR ENVIRONMENTS, FOUR QUESTIONS</p><h3 id="moon-readiness-title">Same family.<br/>Different flight checks.</h3></div></div>
      <p className={s.note}>A comparison of asset types and reviewed readiness, not a bridge diagram. No connecting line implies a working transfer route.</p>
      <div className={s.railGrid}>{rails.map((rail, index) => <article className={s.rail} key={rail.asset}>
        <div className={`${s.orbit} ${s[rail.mark]}`} aria-hidden="true"><span className={s.orbitRing}/><span className={s.orbitCore}>{String(index + 1).padStart(2, '0')}</span><i/></div>
        <p className={s.environment}>{rail.place}</p><h4>{rail.asset}</h4><p className={s.stage}>{rail.stage}</p><p className={s.railNote}>{rail.note}</p>
      </article>)}</div>
      <nav className={s.sources} aria-label="Readiness primary sources"><a href="https://greywick.digital/cltc">Greywick cLTC terms ↗</a><a href="https://docs.litvm.com/other-resources/network-status">LitVM network status ↗</a><a href="https://help.coinbase.com/en/exchange/crypto-transfers/wrapped-assets">Coinbase wrapped-asset guidance ↗</a></nav>
    </section>
    <footer className={s.footer}><span>KEEP THE AMBITION.</span><strong>Keep the evidence closer.</strong><p>Source checks and observation dates are different clocks. The December 15 cLTC launch updates the readiness card; other observations keep their source dates.</p></footer>
  </section>;
}
