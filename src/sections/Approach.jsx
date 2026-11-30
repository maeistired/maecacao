import { Page, Heading, Text, TextLink } from "../ui";
import s from "./Approach.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Statement + the practices behind it, as numbered cards. items: [{ title, text }]
 * brief (home page): short card text and a link to the full version (moreTo).
 * headingAs: "h1" on the About page. tone: background band (see Page).
 */
export default function Approach({ title, accent, statement, items = [], brief = false, moreTo, headingAs = "h2", tone }) {
  return (
    <Page id="approach" label="How I work" meta={`${items.length} practices`} tone={tone}>
      <div className={s.top}>
        <Heading as={headingAs} variant="serif" size="lg" accent={accent}>{title}</Heading>
        <Text size="lg">{statement}</Text>
      </div>
      <ol className={`${s.cards} ${brief ? s.brief : ""}`}>
        {items.map((item, i) => (
          <li key={item.title} className={s.card}>
            <span className={s.num} aria-hidden="true">{pad(i + 1)}</span>
            <h3 className={s.title}>{item.title}</h3>
            <p className={s.text}>{item.text}</p>
          </li>
        ))}
      </ol>
      {brief && moreTo && (
        <div className={s.more}>
          <TextLink to={moreTo}>How I work and the tools I use</TextLink>
        </div>
      )}
    </Page>
  );
}
