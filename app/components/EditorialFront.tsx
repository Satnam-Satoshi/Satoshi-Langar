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
        <small>Cover story &nbsp; / &nbsp; The bridge</small>
        <h2>{community?<>Who can<br/><i>redeem cLTC?</i></>:<>Litecoin<br/><i>on Canton</i></>}</h2>
        <p>You can receive cLTC on Canton without a bridge credential. So why do you need one to get native Litecoin back?</p>
        <a href="/conversations/specials/litecoin-on-canton/">Read the cover story &nbsp; ↗</a>
      </div>
      <img src={community?'/magazine/community-orbit.svg':'/magazine/signal-orbit.svg'} width="640" height="490" alt="Silver Litecoin symbol in orbit against an orange sun"/>
    </section>
    <div className={s.picks}>{picks.map(([label,title,href],i)=>
      <a key={label} href={href}><small>0{i+1} / {label}</small><h3>{title}</h3></a>)}</div>
  </div>
}
