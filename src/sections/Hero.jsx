import { Page, Wordmark, Eyebrow, Heading, Text, Script, Stack } from "../ui";
import s from "./Hero.module.css";

/**
 * Fills exactly one screen under the nav bar, edge to edge. The wordmark and portrait scale to
 * whichever runs out first, the screen's width or its height. On phones the intro paragraph
 * would not fit beside a readable portrait, so it moves just below the hero (introBelow).
 */
export default function Hero({ profile }) {
  const intro = (
    <Stack gap={3}>
      <Text>{profile.intro}</Text>
      <span className={s.signature}><Script size={44} aria-hidden="true">{profile.name}</Script></span>
    </Stack>
  );
  return (
    <>
      <Page id="about" label={profile.role} meta={profile.availability} className={s.hero}>
        <Wordmark aria-hidden="true">Portfolio</Wordmark>
        <div className={s.body}>
          <div className={s.head}>
            <Stack gap={3}>
              <Eyebrow>Hello, I'm</Eyebrow>
              <Heading as="h1" variant="serif" size="lg">{profile.name}</Heading>
              <Eyebrow accent>{profile.tagline}</Eyebrow>
            </Stack>
          </div>
          <div className={s.text}>{intro}</div>
          {profile.photo && (
            <div className={s.portrait}>
              <span className={s.disc} aria-hidden="true" />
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
      <div className={s.introBelow}>{intro}</div>
    </>
  );
}
