import { Page, Text } from "../ui";
import s from "./Hero.module.css";

/** The portfolio's edition year, shown after "Portfolio". Update it when the work is refreshed. */
const EDITION = 2026;

/**
 * First screen. The name is the wordmark, set large in the serif on the left with the tagline,
 * intro and two actions under it; the cut-out portrait stands in a tall stone arch on the right,
 * its head just clearing the arch's top. On upright screens the arch comes first, then the name.
 */
export default function Hero({ profile }) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <Page id="about" label={profile.role} meta={profile.availability} className={s.hero}>
      <div className={s.body}>
        <div className={s.copy}>
          <h1 className={s.name}>
            <span>{first}</span> <span>{rest.join(" ")}</span>{" "}
            <span className={s.edition}>
              Portfolio <span aria-hidden="true">’{String(EDITION).slice(2)}</span>
              <span className="sr-only">{EDITION}</span>
            </span>
          </h1>
          <p className={s.tagline}>{profile.tagline}</p>
          <div className={s.intro}><Text>{profile.intro}</Text></div>
          <div className={s.actions}>
            <a className={s.primary} href="#work">See my work</a>
            <a className={s.secondary} href="#contact">Get in touch</a>
            {profile.resume && (
              <a className={s.resume} href={profile.resume} target="_blank" rel="noreferrer">
                Résumé (PDF)<span className="sr-only">, opens in a new tab</span>
              </a>
            )}
          </div>
        </div>
        {profile.photo && (
          <div className={s.portrait}>
            <span className={s.arch} aria-hidden="true" />
            <img
              className={s.figure}
              src={profile.photo}
              alt={profile.photoAlt}
              width="800"
              height="1227"
              fetchPriority="high"
            />
          </div>
        )}
      </div>
    </Page>
  );
}
