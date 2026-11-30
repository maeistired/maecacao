import { Link } from "react-router";
import { Page, Heading, Text, Grid, Icon } from "../ui";
import { featuredFor, projectsIn, paths } from "../features/projects";
import s from "./FeaturedWork.module.css";

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const thumbOf = (p) => p.thumb ?? p.images[0]?.src;

/**
 * Home page: one tile per area of work, led by the area's name, showing its featured project
 * whole on the stone mount, then a last tile that opens every area and the full list.
 */
export default function FeaturedWork({ categories, projects }) {
  const total = projects.length;
  const picks = categories
    .map((c) => ({ c, p: featuredFor(c, projects), all: projectsIn(projects, c.id) }))
    .filter((x) => x.p);

  return (
    <Page id="work" label="Projects" meta={`${total} projects · ${picks.length} areas`}>
      <div className={s.top}>
        <Grid columns={2} align="end">
          <Heading variant="serif" accent="Projects" />
          <Text size="sm">
            I work across {words[picks.length] ?? picks.length} areas. Here's one project from each;
            open an area to see everything in it.
          </Text>
        </Grid>
      </div>

      <ul className={s.list} style={{ "--count": picks.length + 1 }}>
        {picks.map(({ c, p, all }) => {
          const more = all.length - 1;
          return (
            <li key={c.id} className={s.item}>
              <Link to={paths.category(c.id)} className={s.area}>
                {c.title}
                <span className={s.areaCount}>{all.length}</span>
              </Link>
              <Link to={paths.project(p.id)} className={s.tile}>
                <span className={s.mount}>
                  {thumbOf(p) && <img src={thumbOf(p)} alt="" loading="lazy" />}
                </span>
                <span className={s.title}>{p.title}</span>
              </Link>
              {more > 0 && (
                <Link to={paths.category(c.id)} className={s.more}>
                  +{more} more in {c.title} <Icon name="arrowRight" />
                </Link>
              )}
            </li>
          );
        })}
        <li className={s.item}>
          <Link to={paths.work} className={s.area}>
            All work
            <span className={s.areaCount}>{total}</span>
          </Link>
          <div className={s.moreTile}>
            <p className={s.moreHead}>More work</p>
            <ul className={s.moreList}>
              {picks.map(({ c, all }) => (
                <li key={c.id}>
                  <Link to={paths.category(c.id)}>
                    {c.title}
                    <span className={s.moreCount}>{all.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={paths.work} className={s.moreAll}>
              View all {total} projects <Icon name="arrowRight" />
            </Link>
          </div>
        </li>
      </ul>
    </Page>
  );
}
