import Image from "next/image";
import cocoaFarm from "@/assets/cocoa-farm.jpg";
import {
  CONTACT_EMAIL,
  buildRules,
  sectors,
  fieldProblems,
} from "@/content/site";
import { LogoMark } from "./Logo";
import { MeterDiagram } from "./MeterDiagram";
import { SyncMap } from "./SyncMap";
import { TerrainArt } from "./TerrainArt";
import { Cta, Eyebrow, PixelMark } from "./ui";

export function Hero() {
  return (
    <section className="split hero" id="top">
      <div className="split-media">
        <div className="monitor" aria-hidden="true">
          <div className="monitor-screen">
            <TerrainArt variant={{ kind: "hero" }} />
            <div className="screen-status">Offline · 14 records sealed · sync on signal</div>
            <ul className="screen-legend">
              <li><span className="dot dot-navy" />Records kept</li>
              <li><span className="dot dot-red" />No records yet</li>
              <li><span className="dot dot-white" />Field site</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="split-copy">
        <Eyebrow>Expedition Labs</Eyebrow>
        <h1 className="display">Software for the places no one has measured.</h1>
        <p className="lead">Offline first. Built in the field. Records that get home.</p>
        <p className="body">
          We build offline software and data solutions for farms, mini-grids, water points and
          river basins, where the phone signal drops and the paperwork runs thin.
        </p>
        <Cta href="#sectors" color="navy">See what we build</Cta>
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section className="sectors" id="sectors">
      <div className="sectors-intro">
        <div className="sticky">
          <Eyebrow>What we build</Eyebrow>
          <h2 className="display display-xl">Every place deserves 21st-century tools.</h2>
          <p className="lead lead-muted">Good software shouldn&apos;t stop where the fiber ends.</p>
          <p className="body">
            One set of build rules, one small team per sector. Each tool does a daily job with no
            connection, and sends its records when a signal returns.
          </p>
        </div>
      </div>

      <div className="sector-list">
        {sectors.map((s) => (
          <article className="sector" key={s.tool}>
            <div className="sector-copy">
              <p className="sector-tag">{s.sector}</p>
              <h3>{s.tool}</h3>
              <p className="body">{s.body}</p>
              <p className="used-by"><span>{s.usedByLabel ?? "Used by"}</span> {s.usedBy}</p>
              <Cta href="#contact" color="red">Ask about {s.shortName}</Cta>
            </div>
            {s.diagram === "meter" ? (
              <MeterDiagram />
            ) : s.photo ? (
              <Image
                className="sector-art sector-photo"
                src={s.photo.src}
                alt={s.photo.alt}
                placeholder="blur"
                sizes="(max-width: 1180px) 100vw, 35vw"
                style={{ objectPosition: s.photo.position, aspectRatio: s.photo.aspect }}
              />
            ) : (
              <TerrainArt
                className="sector-art"
                variant={{ kind: "sector", seed: s.art.seed, tone: s.art.tone, label: s.art.label }}
              />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="split why" id="why">
      <div className="split-media">
        <Image
          className="why-photo"
          src={cocoaFarm}
          alt="A cocoa farm on a hillside, shaded by tall banana plants."
          placeholder="blur"
          sizes="(max-width: 960px) 100vw, 50vw"
        />
      </div>
      <div className="split-copy">
        <Eyebrow>Why Expedition Labs?</Eyebrow>
        <h2 className="display">
          We are <PixelMark>expeditionary</PixelMark> developers.
        </h2>
        <p className="lead">You cannot fix what no one has measured.</p>
        <p className="body">
          Many of the world&apos;s hardest problems sit in places with no reliable records. The
          places that matter most are the hardest to reach. We go where most software skips.
        </p>
        <p className="body">
          We build on the ground. We work alongside the people who use what we build, and we stay
          until it works.
        </p>
      </div>
    </section>
  );
}

export function BuildRules() {
  return (
    <section className="rules" id="how">
      <div className="rules-head">
        <Eyebrow>How we build</Eyebrow>
        <h2 className="display display-lg">Offline is the default, not the fallback.</h2>
        <p className="lead lead-muted">One set of build rules for every tool.</p>
      </div>
      <ul className="rule-grid">
        {buildRules.map((r) => (
          <li key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecordsHome() {
  return (
    <section className="records" id="records">
      <div className="records-inner">
        <div className="records-copy">
          <Eyebrow>How records get home</Eyebrow>
          <h2 className="display display-lg">Stored on the phone. Sent when a signal returns.</h2>
          <p className="body">
            People weigh and buy crops, read meters, log repairs and record rainfall with no
            connection. Records are kept safely on the phone and sent automatically once it reaches
            a signal. They go to the systems governments and programs already use.
          </p>
          <p className="body">
            With permission, those records become baselines: the first reliable picture of how a
            district, a grid or a river basin is really doing. Records belong to the people and
            programs that keep them.
          </p>
        </div>
        <div className="fallback">
          <SyncMap />
        </div>
      </div>
    </section>
  );
}

export function Engineering() {
  return (
    <section className="engineering" id="engineering">
      <div className="engineering-copy">
        <Eyebrow>Engineering</Eyebrow>
        <h2 className="display display-lg">We build where the signal ends.</h2>
        <p className="body">
          Most software assumes a network, steady power and new hardware. We develop for places
          that have none of them, where basic measurements have often never been taken.
        </p>
        <p className="body">These are the problems we engineer for:</p>
        <Cta href="#contact" color="navy">Send us a field problem</Cta>
      </div>
      <ul className="checklist">
        {fieldProblems.map((c) => (
          <li key={c.title}>
            <strong>{c.title}</strong>
            <span>{c.body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#top" aria-label="Expedition Labs, back to top">
            <LogoMark className="footer-logo" />
            <span>Expedition Labs</span>
          </a>
          <p className="footer-line">
            Offline software and data solutions for the places no one has measured.
          </p>
        </div>
        <div className="footer-contact">
          <Eyebrow light>Contact</Eyebrow>
          <Cta href={`mailto:${CONTACT_EMAIL}`} color="light">Write to us</Cta>
        </div>
      </div>
      <p className="footer-legal">© 2026 Expedition Labs</p>
    </footer>
  );
}
