import { Page, Heading, Text, FactList } from "../ui";
import s from "./AboutMe.module.css";

/**
 * About page opener: a second photo of Mae beside a personal write-up and a few quick facts.
 * Until a photo is set, the frame shows a quiet placeholder so the layout holds.
 */
export default function AboutMe({ title, accent, photo, photoAlt = "", lede, paragraphs = [], facts = [] }) {
  return (
    <Page id="about-me" label="About me">
      <div className={s.layout}>
        <figure className={s.photo}>
          {photo ? (
            <img src={photo} alt={photoAlt} />
          ) : (
            <span className={s.placeholder}>Photo coming soon</span>
          )}
        </figure>
        <div className={s.text}>
          <Heading as="h1" variant="serif" size="lg" accent={accent}>{title}</Heading>
          {lede && <p className={s.lede}>{lede}</p>}
          {paragraphs.length > 0 && (
            <div className={s.body}>
              {paragraphs.map((p, i) => <Text key={i}>{p}</Text>)}
            </div>
          )}
          <div className={s.facts}>
            <FactList items={facts} columns={2} />
          </div>
        </div>
      </div>
    </Page>
  );
}
