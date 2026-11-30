import { Text, TextLink, FactList, Stack } from "../ui";
import ProjectCard from "./ProjectCard";
import s from "./BusinessShowcase.module.css";

/**
 * The business's own page: what it is and Mae's role, then every piece, grouped by project.group
 * ("Brand", "Packaging", "Social", "Web" …) in the order the groups first appear.
 */
export default function BusinessShowcase({ category, projects }) {
  const groups = [];
  for (const p of projects) {
    const name = p.group || "More work";
    const g = groups.find((x) => x.name === name) ?? groups[groups.push({ name, items: [] }) - 1];
    g.items.push(p);
  }

  return (
    <Stack gap={6}>
      <div className={s.intro}>
        <Text size="lg">{category.intro}</Text>
        <Stack gap={3}>
          <FactList items={[{ label: "Role", value: category.role }]} columns={1} />
          {category.link && <TextLink href={category.link}>Visit {category.title}</TextLink>}
        </Stack>
      </div>
      {groups.map((g) => {
        const id = `group-${g.name.toLowerCase().replace(/\W+/g, "-")}`;
        return (
          <section key={g.name} className={s.group} aria-labelledby={id}>
            <h2 id={id} className={s.groupTitle}>{g.name}</h2>
            <ul className={s.grid}>
              {g.items.map((p) => (
                <li key={p.id}><ProjectCard project={p} summary={false} /></li>
              ))}
            </ul>
          </section>
        );
      })}
    </Stack>
  );
}
