import { Page, Wordmark, Eyebrow, Heading, Text, Script, ImageFrame, Stack } from "../ui";
import s from "./Hero.module.css";

export default function Hero({ profile }) {
  return (
    <Page id="about" label={profile.role} meta={profile.availability}>
      <Wordmark aria-hidden="true">Portfolio</Wordmark>
      <div className={s.body}>
        <Stack gap={3}>
          <Eyebrow>Hello, I'm</Eyebrow>
          <Heading as="h1" variant="serif" size="lg">{profile.name}</Heading>
          <Eyebrow accent>{profile.tagline}</Eyebrow>
          <Text>{profile.intro}</Text>
          <Script size={44} aria-hidden="true">{profile.name}</Script>
        </Stack>
        <div className={s.portrait}>
          <span className={s.disc} />
          <ImageFrame src={profile.photo} alt={profile.photoAlt} ratio="1 / 1" shape="circle" />
        </div>
      </div>
    </Page>
  );
}
