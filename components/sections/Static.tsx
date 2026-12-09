import Img from "@/components/Img";
import LazyVideo from "@/components/LazyVideo";
import Words from "@/components/Words";
import { ArrowRight, Facebook, Instagram, WhatsApp, YouTube } from "@/components/Icons";
import { CONTACT, DOGS, GALLERY_A, GALLERY_B, RITUALS } from "@/lib/site";

export function Welcome() {
  return (
    <section id="welcome" className="frame navy welcome" aria-labelledby="welcome-h">
      <div className="welcome-video">
        <LazyVideo src="/media/anima-reel.mp4" poster="/img/reel-poster.jpg" width={540} height={704} />
      </div>
      <div className="welcome-mid-col">
        <div className="welcome-copy">
          <Words className="h2" id="welcome-h">Anima Retreat is for everyone who wishes to experience Balinese culture at its fullest.</Words>
          <p className="lede" data-reveal="">
            We are in the heart of traditional Bali, where rice fields still shape the land. Taste local flavours, visit less touristy temples and join authentic rituals and healing practices.
          </p>
          <div className="chips" data-reveal="">
            <span className="chip">Adults-only</span>
            <span className="chip">Full board</span>
            <span className="chip">Two swimming pools</span>
            <span className="chip">Friendly dogs on site</span>
          </div>
        </div>
        <figure className="welcome-wide"><Img name="garden-lawn" sizes="(min-width: 1024px) 56vw, 100vw" /></figure>
      </div>
      <div className="welcome-stack" data-tiles="">
        <figure><Img name="guests-hug" sizes="(min-width: 1024px) 120vh, 200vw" /></figure>
        <blockquote className="welcome-quote" data-tile="">
          Switch off your mind, reconnect with yourself, enjoy the moment. <b>This is Bali, this is Anima.</b>
        </blockquote>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section id="philosophy" className="frame ivory philo" aria-labelledby="philo-h">
      <div className="philo-main">
        <Img name="soul-tree" sizes="(min-width: 1024px) 140vh, 100vw" />
      </div>
      <div className="philo-side">
        <div className="philo-copy">
          <h2 className="philo-word" id="philo-h" data-reveal="">Anima</h2>
          <p className="philo-mean" data-reveal="">
            Latin for <b>soul</b>, the very source of consciousness.
          </p>
          <p className="lede" data-reveal="">
            A name meant to resonate within you. This place holds an energy that lifts the spirit, sparks creativity and gives a sense of belonging, so you leave rejuvenated and alive.
          </p>
        </div>
        <div className="philo-lower" data-tiles="">
          <figure><Img name="soul-buddha" sizes="(min-width: 1024px) 90vh, 75vw" /></figure>
          <figure className="philo-emblem" data-tile="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/anima-logo.png" alt="" width={266} height={91} loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Villa() {
  return (
    <section id="villa" className="frame navy villa" aria-labelledby="villa-h">
      <div className="villa-copy">
        <Words className="h2" id="villa-h">Villa The Edge, our urban sister</Words>
        <p className="lede" data-reveal="">
          A modern loft between Umalas and Petitenget with glass walls, Japanese-style ceilings, a lush garden and a private pool, minutes from the beaches.
        </p>
        <ul className="villa-near" data-reveal="">
          <li><b>Walk to</b> Nook, My Cocotte, Dua Umalas</li>
          <li><b>5 min to</b> Batu Belig, Petitenget and Seminyak beaches</li>
          <li><b>13 km to</b> the airport, 14 km to Tanah Lot</li>
        </ul>
        <div className="chips" data-reveal="">
          <span className="chip">3 bedrooms</span>
          <span className="chip">4 bathrooms</span>
          <span className="chip">Up to 6 guests</span>
          <span className="chip">15 × 4 m pool</span>
        </div>
        <div data-reveal="">
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-solid">
            Ask about the villa <ArrowRight />
          </a>
        </div>
      </div>
      <figure className="v-aerial"><Img name="edge-aerial" sizes="(min-width: 1024px) 60vw, 100vw" /></figure>
      <figure className="v-house"><Img name="edge-house" sizes="(min-width: 1024px) 75vh, 90vw" /></figure>
      <figure className="v-pool"><Img name="edge-pool" sizes="(min-width: 1024px) 66vh, 90vw" /></figure>
      <figure className="v-bed"><Img name="edge-night" sizes="(min-width: 1024px) 66vh, 100vw" /></figure>
    </section>
  );
}

export function Rituals() {
  return (
    <section id="rituals" className="frame navy rit" aria-labelledby="rit-h">
      <div className="rit-head">
        <Words className="h2" id="rit-h">Sacred Balinese experiences</Words>
        <p className="lede" data-reveal="">
          Purification ceremonies and healing led by priests and healers of Pasraman Kayumanis, arranged for you by our team.
        </p>
      </div>
      <div className="rit-grid" data-tiles="">
        {RITUALS.map((r) => (
          <article key={r.title} className="rit-card" data-tile="">
            <figure><Img name={r.img} sizes="(min-width: 1024px) 90vh, 100vw" /></figure>
            <div className="rit-body">
              <h3>{r.title}</h3>
              <span className="local">{r.local}</span>
              <p>{r.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="rit-notes" data-reveal="">
        <span><b>Wear</b> comfortable clothing, white if you can</span>
        <span><b>Timing</b> set with the guru, often on holy days</span>
        <span><b>Please note</b> women who are menstruating may not enter sacred places</span>
      </div>
    </section>
  );
}

export function Cuisine() {
  return (
    <section id="cuisine" className="frame sand cui" aria-labelledby="cui-h">
      <div className="cui-collage" data-tiles="">
        <figure className="c-wide"><Img name="food-table" sizes="(min-width: 1024px) 80vh, 100vw" /></figure>
        <figure><Img name="food-drink" sizes="(min-width: 1024px) 50vh, 66vw" /></figure>
        <figure><Img name="food-plate" sizes="(min-width: 1024px) 50vh, 66vw" /></figure>
        <figure><Img name="food-mie" sizes="(min-width: 1024px) 50vh, 66vw" /></figure>
        <figure><Img name="food-bowl" sizes="(min-width: 1024px) 50vh, 66vw" /></figure>
      </div>
      <div className="cui-copy">
        <Words className="h2" id="cui-h">Go local, go tasty</Words>
        <p className="lede" data-reveal="">
          Our menu is entirely local Indonesian food: the freshest ingredients, support for local farmers and a real taste of Balinese cuisine.
        </p>
        <div className="board" data-reveal="">
          <strong>Full board is included</strong>
          <span>Breakfast, lunch, dinner, water, tea and coffee. Other drinks are extra.</span>
        </div>
        <ul className="benefits" data-reveal="">
          <li>Fewer food miles</li>
          <li>Fresher, richer in nutrients</li>
          <li>Keeps farmland alive</li>
        </ul>
        <div className="chefs" data-tiles="">
          <figure className="chef">
            <Img name="chef-luhgede" sizes="363px" />
            <figcaption><b>Chef LuhGede</b></figcaption>
          </figure>
          <figure className="chef">
            <Img name="chef-dewa" sizes="363px" />
            <figcaption><b>Chef Dewa</b></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="frame navy team" aria-labelledby="team-h">
      <div className="team-left">
        <div className="team-copy">
          <Words className="h2" id="team-h">The people and paws of Anima</Words>
          <p className="lede" data-reveal="">
            Our team built Anima as a sanctuary for happiness and will help you enjoy it to the fullest. Four Balinese dogs, part Golden Retriever and part Kintamani, are the real hosts.
          </p>
        </div>
        <div className="team-people" data-tiles="">
          <figure className="person">
            <Img name="team-dewa" sizes="440px" />
            <figcaption><b>Pak Dewa</b><span>Keeps everything running smoothly</span></figcaption>
          </figure>
          <figure className="person">
            <Img name="team-ibu" sizes="440px" />
            <figcaption><b>Ibu Mita & Ibu Risal</b><span>Housekeeping, here for anything you need</span></figcaption>
          </figure>
        </div>
      </div>
      <div className="team-right">
        <figure className="family">
          <Img name="furry-family" sizes="(min-width: 1024px) 56vw, 100vw" />
          <figcaption><b>Our furry family</b><span>An adults-only resort with friendly dogs on site</span></figcaption>
        </figure>
        <div className="dogs" data-tiles="">
          {DOGS.map((d) => (
            <figure key={d.name} className="dog">
              <div className="dog-img"><Img name={d.img} sizes="(min-width: 1024px) 15vw, 100vw" /></div>
              <figcaption>
                <b>{d.name}</b>
                <span>{d.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`}>
      <div className="marquee-track">
        {list.map((k, i) => (
          <figure key={`${k}-${i}`} aria-hidden={i >= items.length ? "true" : undefined}>
            <Img name={k} sizes="(min-width: 1024px) 60vh, 300px" alt={i >= items.length ? "" : undefined} />
          </figure>
        ))}
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="frame ivory gal" aria-labelledby="gal-h">
      <div className="gal-head">
        <Words className="h2" id="gal-h">Moments at Anima</Words>
        <a href={CONTACT.instagram} target="_blank" rel="noopener" className="btn btn-line" data-reveal="">
          <Instagram /> Follow @animainbali
        </a>
      </div>
      <Row items={GALLERY_A} />
      <Row items={GALLERY_B} reverse />
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="frame frame-last navy contact" aria-labelledby="contact-h">
      <div className="contact-img">
        <Img name="lobby" sizes="(min-width: 1024px) 120vh, 100vw" />
      </div>
      <div className="contact-panel">
        <Words className="h2 contact-title" id="contact-h" accent="It is an experience.">Anima is not a place. It is an experience.</Words>
        <div className="contact-actions" data-reveal="">
          <a href={CONTACT.booking} target="_blank" rel="noopener" className="btn btn-solid">
            Book on Booking.com <ArrowRight />
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-line">
            <WhatsApp /> WhatsApp us
          </a>
        </div>
        <div className="contact-tiles" data-tiles="">
          <a className="c-tile" data-tile="" href={CONTACT.phoneHref}><span>Call us</span><b>{CONTACT.phone}</b></a>
          <a className="c-tile" data-tile="" href={`mailto:${CONTACT.email}`}><span>Write to us</span><b>{CONTACT.email}</b></a>
          <a className="c-tile" data-tile="" href={CONTACT.maps} target="_blank" rel="noopener"><span>Find us</span><b>Tabanan, Bali. Get directions</b></a>
          <div className="c-tile" data-tile="">
            <span>Follow us</span>
            <div className="socials">
              <a className="social" href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
              <a className="social" href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
              <a className="social" href={CONTACT.youtube} target="_blank" rel="noopener" aria-label="YouTube"><YouTube /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
