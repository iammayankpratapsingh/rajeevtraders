'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, Clock3, MapPin, Menu, Navigation, Phone, Plus, Star, X } from 'lucide-react';
import materials from '../public/materials.png';

import { maps, directions, tel, products } from './store';

const whatsapp = (product = 'cement and TMT bars') =>
  'https://wa.me/919058979797?text=' + encodeURIComponent(`Hello Rajeev Traders, could you share today's rates and availability for ${product}?`);
const links = ['Home', 'Products', 'Visit us'];
function WhatsApp() {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.55 16.45L1 23l5.7-1.47A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.4 16.85l-.62-.34-3.2.83.85-3.12-.36-.64A9 9 0 0 1 12 3Z"/>
    <path d="M8.4 6.8c.4 0 .6.1.8.6l1 2.3c.1.3 0 .5-.2.8l-.7.9c-.15.2-.12.4.03.64a8 8 0 0 0 3.75 3.12c.3.12.47.08.65-.15l1-1.25c.2-.27.43-.3.7-.19l2.46 1.17c.3.15.35.3.32.63-.12 1.62-1.46 2.6-3.13 2.49-3.56-.32-8.68-4.58-8.68-8.06 0-1.62 1.02-3 2-3Z"/>
  </svg>;
}

function Header() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      const sections = document.querySelectorAll('main section');
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom || sections[2].getBoundingClientRect().top < innerHeight * .42 ? 2 :
        sections[1].getBoundingClientRect().top < innerHeight * .42 ? 1 : 0);
    };
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <a href="#home" className="brand" onClick={() => setOpen(false)}><Image src="/icon.svg" alt="" width={40} height={40} unoptimized/>Rajeev Traders</a>
    <nav className={open ? 'open' : ''}>{links.map((name, i) =>
      <a key={name} href={'#' + name.split(' ')[0].toLowerCase()} aria-current={i === active ? 'location' : undefined}
        onClick={() => setOpen(false)}>{name}</a>)}</nav>
    <a href={tel} className="button black"><Phone size={16}/>Call now</a>
    <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Showcase() {
  const [selected, select] = useState<number | null>(null);
  return <div className="showcase" onKeyDown={e => e.key === 'Escape' && select(null)}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) select(null); }}>
    <Image src={materials} alt="ACC, mycem and Bangur cement bags beside a bundle of Sidhbali TMT steel bars" preload sizes="(max-width: 760px) 90vw, 52vw"/>
    <a className="dealer" href={whatsapp('ACC Cement')} aria-label="Authorized Dealer ACC — enquire on WhatsApp">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="seal-top" d="M 18 60 A 42 42 0 0 1 102 60"/>
          <path id="seal-bottom" d="M 9 60 A 51 51 0 0 0 111 60"/>
        </defs>
        <circle cx="60" cy="60" r="59" fill="currentColor"/>
        <circle cx="60" cy="60" r="55" fill="none" stroke="white"/>
        <circle cx="60" cy="60" r="37" fill="white"/>
        <g fill="white" fontSize="11.5" fontWeight="800" textAnchor="middle">
          <text letterSpacing="1.3"><textPath href="#seal-top" startOffset="50%">AUTHORIZED</textPath></text>
          <text letterSpacing="3"><textPath href="#seal-bottom" startOffset="50%">DEALER</textPath></text>
          <circle cx="14" cy="60" r="2.5"/><circle cx="106" cy="60" r="2.5"/>
        </g>
        <text x="59" y="71" textAnchor="middle" fill="currentColor" fontFamily="Arial, sans-serif"
          fontStyle="italic" fontSize="31" fontWeight="900" letterSpacing="-2">ACC</text>
      </svg>
    </a>
    {products.map((p,i) => <div className={'spot spot'+i} key={p.title}>
      <button aria-label={'Show ' + p.title + ' details'} aria-expanded={selected === i} onClick={() => select(selected === i ? null : i)}>
        {selected === i ? <X/> : <Plus/>}
      </button>
      {selected === i && <a className="tip" href={whatsapp(p.title)}><strong>{p.title}</strong>Ask for price {p.unit} ↗</a>}
    </div>)}
  </div>;
}

export default function Home() {
  return <>
    <Header/>
    <main>
      <section id="home">
        <div className="hero">
          <div className="intro">
            <a className="label location" href={maps}><MapPin size={16}/>Dhampur, Uttar Pradesh</a>
            <h1>Rajeev<br/>Traders<span>.</span></h1>
            <p>Shop ACC, Bangur and mycem cement plus Sidhbali TMT bars in Dhampur. Ask us for today’s rates and availability.</p>
            <div className="actions">
              <a className="button blue" href={whatsapp()}><WhatsApp/>WhatsApp us</a>
              <a className="button outline" href={directions}>Get directions <ArrowUpRight size={18}/></a>
            </div>
          </div>
          <Showcase/>
        </div>
        <div className="base">
          <a className="label scroll" href="#products"><ArrowDown size={18}/>Explore products</a>
          <a className="rating" href={maps}><b>5.0</b><span>{[1,2,3,4,5].map(i => <Star size={15} key={i} fill="currentColor"/>)}</span>Google reviews <ArrowUpRight size={15}/></a>
        </div>
      </section>
      <section id="products">
        <div className="label">01 / Products</div>
        <h2>Cement &amp; TMT steel<span>.</span></h2>
        {products.map((p,i) => <article key={p.title}>
          <div className={'crop crop'+i}><Image src={materials} alt="" sizes="520px"/></div>
          <h3>{p.title}</h3><p>{p.detail}</p>
          <div className="brand-rates">
            {p.brands.map(brand => <a key={brand} href={whatsapp(brand)} aria-label={'Ask for ' + brand + ' rates on WhatsApp'}>
              <WhatsApp/>{brand}<ArrowUpRight size={15}/>
            </a>)}
          </div>
        </article>)}
        <div className="questions" id="questions">
          <h3>Before you visit<span>.</span></h3>
          <details open>
            <summary>How can I check today’s cement price in Dhampur?</summary>
            <p>Call <a href={tel}>+91 90589 79797</a> or choose a cement brand above to ask for the price per bag on WhatsApp. Include the cement grade and how many bags you need.</p>
          </details>
          <details>
            <summary>Where can I buy ACC cement in Dhampur?</summary>
            <p>Rajeev Traders is an authorized ACC cement dealer opposite Kaliya Bala Mandir in Dhampur, Bijnor district. We also stock Bangur and mycem cement.</p>
          </details>
          <details>
            <summary>How do I get a rate for Sidhbali TMT bars?</summary>
            <p>Send the bar diameter in millimetres, steel grade and required weight on <a href={whatsapp('Sidhbali TMT bars')}>WhatsApp</a>. Ask for the current rate per kg and confirm stock for each size.</p>
          </details>
          <details>
            <summary>Is Rajeev Traders open on Sundays?</summary>
            <p>Yes. The Dhampur store opens from 8 AM to 8 PM on Sundays and every other day except Wednesday.</p>
          </details>
          <details>
            <summary>How do I reach the shop from nearby towns?</summary>
            <p>Choose your starting town for directions to Rajeev Traders in Dhampur. If you’re travelling for a particular grade or size, call ahead to check stock.</p>
            <div className="routes">
              {['Sherkot', 'Nehtaur', 'Seohara'].map(town =>
                <a key={town} href={directions + '&origin=' + encodeURIComponent(town + ', Bijnor, Uttar Pradesh, India')}>
                  {town} to Dhampur <ArrowUpRight size={15}/>
                </a>)}
            </div>
          </details>
          <details lang="hi">
            <summary>धामपुर में सीमेंट और सरिया का आज का भाव कैसे पता करें?</summary>
            <p>राजीव ट्रेडर्स को <a href={tel}>90589 79797</a> पर कॉल करें या <a href={whatsapp('cement and TMT bars')}>WhatsApp</a> पर अपनी सूची भेजें। सीमेंट के लिए ब्रांड और बोरियों की संख्या बताएं। सरिया के लिए मोटाई और वजन बताएं।</p>
          </details>
        </div>
      </section>
      <section id="visit">
        <div>
          <div className="label">02 / Visit us</div>
          <h2>Rajeev Traders<span>.</span></h2>
          <a className="line" href={maps}><MapPin/>Opposite Kaliya Bala Mandir<br/>Dhampur, Bijnor, Uttar Pradesh 246761</a>
          <div className="line"><Clock3/>Open every day except Wednesday<br/>8 AM – 8 PM</div>
          <div className="actions"><a className="button blue" href={tel}><Phone size={17}/>+91 90589 79797</a><a className="button outline" href={whatsapp()}><WhatsApp/>WhatsApp</a></div>
        </div>
        <div className="map">
          <iframe title="Rajeev Traders in Dhampur" loading="lazy" src="https://www.google.com/maps?q=29.315035,78.5038641&z=16&output=embed"/>
          <a className="button black" href={directions}><Navigation size={17}/>Get directions</a>
        </div>
      </section>
    </main>
    <footer>
      <span>© Rajeev Traders</span>
      <div className="credit">
        <span>Maintained and developed by <strong>Mayank Pratap Singh</strong></span>
        <a href="tel:+918433277137"><Phone size={14} aria-hidden="true"/>+91 8433277137</a>
      </div>
      <a href="#home">Back to top <ArrowUp size={16}/></a>
    </footer>
  </>;
}
