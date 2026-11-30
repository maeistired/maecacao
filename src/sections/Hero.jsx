import { Page, Wordmark, Eyebrow, Heading, Text, Script, Stack } from "../ui";
import s from "./Hero.module.css";

export default function Hero({ profile }) {
  return (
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
        <div className={s.text}>
          <Stack gap={3}>
            <Text>{profile.intro}</Text>
            <Script size={44} aria-hidden="true">{profile.name}</Script>
          </Stack>
        </div>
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
  );
}
