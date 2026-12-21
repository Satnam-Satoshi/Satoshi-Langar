import {latestPublishedIssue as issue} from '../data/latest-published-issue';
import {formatEditionDate} from '../data/editions';
import s from './EditorialFront.module.css';

export default function EditorialFront({community=false}:{community?:boolean}) {
  const picks = [
    ['Daily edition', issue.title, issue.page],
    ['Special report', 'Litecoin to the Moon', '/conversations/specials/litecoin-to-the-moon/'],
    community ? ['Community', 'Find a Litecoin gathering', '/conversations/events/'] :
      ['Privacy', 'What can the ledger see?', '/conversations/specials/privacy-is-a-choice/'],
  ];
  return <div className={s.paper} data-front={community?'community':'signal'}>
    <header>
      <h1>{community?'Satnam':'LTC'} <i>{community?'Satoshi':'Magazine'}</i></h1>
      <small>Bitcoin &amp; Litecoin · {formatEditionDate(issue.date)}</small>
      <a href="/conversations/feed.xml">Follow RSS ↗</a>
    </header>
    <nav aria-label="Reader shortcuts">
      <a href={issue.page}>Daily edition</a><a href="/conversations/updates/">Newsroom</a>
      <a href="/conversations/litecoin/">Explore Litecoin</a><a href="/conversations/desks/">Markets</a>
      <a href="/conversations/community/">Community</a><a href="/conversations/start/">New here? →</a>
    </nav>
    <section className={s.lead}>
      <div>
        <small>Field notes &nbsp; / &nbsp; December 21</small>
        <h2>{community?<>Who holds<br/><i>the copper?</i></>:<>Copper<br/><i>and code</i></>}</h2>
        <p>What would a pound of copper on Litecoin actually buy you? Follow Toto’s proposed pilot, Greywick’s live bridge and LitVM’s testnet.</p>
        <a href="/conversations/fieldnotes/">Read the field notes ↗</a>
      </div>
      <img src="/magazine/fieldnotes-1221/copper.jpg" width="1200" height="630" alt="A pound of copper. CuTT pilot proposal."/>
    </section>
    <div className={s.picks}>{picks.map(([label,title,href],i)=>
      <a key={label} href={href}><small>0{i+1} / {label}</small><h3>{title}</h3></a>)}</div>
  </div>
}
