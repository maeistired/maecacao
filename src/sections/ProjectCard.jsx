import { ImageFrame, Numeral, Text } from "../ui";
import s from "./ProjectCard.module.css";

/** Thumbnail + "01  Title / Category" caption. image: { src, alt } */
export default function ProjectCard({ number, title, category, image, href }) {
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper className={s.card} href={href}>
      <ImageFrame src={image?.src} alt={image?.alt} ratio="1 / 1" />
      <div className={s.caption}>
        <Numeral value={number} />
        <div>
          <strong className={s.title}>{title}</strong>
          <Text size="sm">{category}</Text>
        </div>
      </div>
    </Wrapper>
  );
}
