import s from './page.module.css';
export const metadata={title:'A pound of copper, a bridge and a testnet | LTC Magazine',description:'How to distinguish the proposed CuTT pilot, Canton mainnet cLTC and LiteForge test assets.',openGraph:{images:['https://ltcmagazine.org/magazine/fieldnotes-1221/copper.jpg']}};
export default function FieldNotes(){return <main className={s.page}>
<nav><a href="/conversations/">LTC Magazine</a> / Field notes · 21 December 2026</nav>
<h1>What does a token entitle you to?</h1>
<p>A pound of copper can sit in a warehouse while a token changes hands. A Litecoin holder can receive an asset on another network without having permission to redeem it. And a developer can run an entire payment demo without spending a real coin.</p>
<p>Three stories give us a practical way to read the next launch announcement. Ask where the asset lives, who can turn it into something else and what evidence you can check today.</p>
<nav><a href="#copper">01 Copper</a><a href="#canton">02 Canton</a><a href="#liteforge">03 LiteForge</a></nav>
<section id="copper"><img src="/magazine/fieldnotes-1221/copper.jpg" alt="A pound of copper. CuTT pilot proposal."/>
<small>17 December · Partnership announced</small><h2>Follow the pound.</h2>
<p>Toto Finance and the Litecoin Foundation signed a twelve-month memorandum of understanding. Their proposed Copper Now token, CuTT, would represent one pound of COMEX Grade 1 copper cathode stored in the United States. Toto names Litecoin and LitVM as the infrastructure it intends to use.</p>
<p>The first pilot is targeted for January through March 2027, subject to technical readiness. Paying for copper with LTC and a program for miners are possibilities the partners plan to explore.</p>
<aside>Suppose you hold one token. Can you collect one pound? A unit of account alone cannot tell you the minimum delivery size, who pays freight or whether you qualify. Look for the warehouse records, independent reconciliation with tokens issued and written redemption terms.</aside>
<nav><a href="https://totofinance.com/newsroom/toto-finance-litecoin-foundation-partnership/">Toto Finance proposal ↗</a><a href="https://litecoin.com/news/toto-finance-and-the-litecoin-foundation-partner-to-bring-tokenized-copper-to-litecoin">Foundation announcement ↗</a></nav></section>
<section id="canton"><img src="/magazine/fieldnotes-1221/canton.jpg" alt="Who signs on Canton? Wallets and credentials."/>
<small>15 December · Mainnet launch</small><h2>Receiving and redeeming are two different actions.</h2>
<p>The Litecoin Foundation announced that Greywick’s cLTC went live on Canton. Greywick says a Canton party can receive and transfer cLTC without a bridge credential. Creating it or redeeming it for native LTC requires that credential.</p>
<aside>If a client offers to pay you in cLTC, ask how you would get native LTC back. Check eligibility and the issuer’s reserve evidence before agreeing on a payment method.</aside>
<h3>What changed on December 19?</h3>
<p>Canton announced an opt-in signing upgrade for compatible wallets and validators using ML-DSA-65. Its roadmap puts migration of existing wallets and validators in the first quarter of 2027. A network announcement does not establish which signing method a particular wallet uses. It also leaves the bridge’s redemption rules separate.</p>
<nav><a href="https://litecoin.com/news/cltc-litecoin-on-canton-network-is-live">Launch ↗</a><a href="https://greywick.digital/cltc">Greywick terms ↗</a><a href="https://www.canton.network/canton-network-press-releases/canton-network-fast-tracks-its-first-post-quantum-upgrade">Canton roadmap ↗</a><a href="/conversations/specials/litecoin-on-canton/">Read the full special →</a></nav></section>
<section id="liteforge"><img src="/magazine/fieldnotes-1221/liteforge.jpg" alt="Built for testing. LitVM LiteForge."/>
<small>Checked 21 December · Testnet</small><h2>What a demo can prove.</h2>
<p>LitVM identifies LiteForge as its testnet. A developer can use test zkLTC to demonstrate a contract, show a transaction in an explorer and explain a failed transfer. Those steps demonstrate software behavior. They cannot establish the existence of warehouse inventory or a production redemption service.</p>
<h3>Where the V2 roadmap fits</h3><p>In its <a href="https://www.litvm.com/blog/introducing-litvm-v2">October 27 V2 update</a>, LitVM described work on Charms integrations for Litecoin and Ethereum, alongside a planned infrastructure move to Zeeve. One concerns how assets can move between systems. The other concerns who runs the underlying services. For a copper pilot, ask for a published contract and evidence tying its supply to the custodian’s records.</p>
<p>Another effort, Operation Litecoin, describes testing a Litecoin Core release candidate. That is a separate project from testing a smart contract on LiteForge.</p>
<aside>Builders, share one public transaction, the network name, what you expected and what happened. What should the next tester try? Keep keys and recovery phrases private.</aside>
<nav><a href="https://www.litvm.com/">LitVM documentation ↗</a><a href="https://testnet.litvm.com/">Testnet hub ↗</a><a href="https://www.litvm.com/operation-litecoin">Operation Litecoin ↗</a></nav></section>
<nav><a href="/conversations/community/">Community Wire →</a><a href="/conversations/updates/">Newsroom →</a><a href="/conversations/archive/">Issue library →</a></nav>
</main>}
