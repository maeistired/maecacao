import { useState } from "react";
import { useNavigate, useOutletContext, useParams, useSearchParams } from "react-router";
import { Page, Heading } from "../ui";
import { ProjectIndex, ProjectFeature, BusinessShowcase } from "../sections";
import { usePageTitle } from "../features/navigation";
import { projectsIn, paths } from "../features/projects";
import NotFoundPage from "./NotFoundPage";
import s from "./WorkPage.module.css";

const plural = (n) => `${n} ${n === 1 ? "project" : "projects"}`;
const SHORT = 6; // options shown per group before "Show all"
const list = (value) => (value ? value.split(",").filter(Boolean) : []);

/** Everything a visitor might type: title, tags, tools, role, context and summary. */
const haystack = (p) =>
  [p.title, ...(p.tags ?? []), ...(p.made ?? []), p.tools, p.role, p.context, p.description, p.year].filter(Boolean).join(" ").toLowerCase();
const matchesQuery = (p, query) => {
  const text = haystack(p);
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.includes(w));
};

/**
 * /work works like a shop's results page: filters in a sidebar (Area, What I made and Skills
 * checkboxes with counts, ticks in one group widen, groups narrow each other), a search box and a results line
 * above the list, then each project's write-up below. Filters live in the address
 * (?area=…&made=…&skill=…&q=…) so a filtered list can be shared. /work/:categoryId opens with that area
 * ticked; a "showcase" category (the business) keeps its own page.
 */
export default function WorkPage() {
  const { categoryId } = useParams();
  const { projects, categories } = useOutletContext();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [panelOpen, setPanelOpen] = useState(false);
  const [expanded, setExpanded] = useState({});

  const routeCategory = categoryId ? categories.find((c) => c.id === categoryId) : null;
  const showcase = routeCategory?.kind === "showcase";
  const areaOptions = categories.filter((c) => c.kind !== "showcase" && projectsIn(projects, c.id).length > 0);
  // Options sorted by how many projects have them, then A–Z.
  const optionsFor = (key) => {
    const all = projects.flatMap((p) => p[key] ?? []);
    const n = (v) => all.filter((x) => x === v).length;
    return [...new Set(all)].sort((a, b) => n(b) - n(a) || a.localeCompare(b));
  };
  const madeOptions = optionsFor("made");
  const skillOptions = optionsFor("tags");

  const query = params.get("q") ?? "";
  const areas = categoryId && !showcase ? [categoryId] : list(params.get("area"));
  const made = list(params.get("made"));
  const skills = list(params.get("skill"));
  const single = areas.length === 1 ? categories.find((c) => c.id === areas[0]) : null;

  usePageTitle(showcase ? routeCategory.title : single ? single.title : "Work");
  if (categoryId && !routeCategory) return <NotFoundPage />;

  /** Writes the filters to /work?… (leaving an area's own address once its filters change). */
  const apply = (next) => {
    const merged = { area: areas, made, skill: skills, q: query, ...next };
    const search = new URLSearchParams();
    if (merged.area.length) search.set("area", merged.area.join(","));
    if (merged.made.length) search.set("made", merged.made.join(","));
    if (merged.skill.length) search.set("skill", merged.skill.join(","));
    if (merged.q) search.set("q", merged.q);
    if (categoryId) navigate({ pathname: paths.work, search: search.toString() }, { replace: true, preventScrollReset: true });
    else setParams(search, { replace: true, preventScrollReset: true });
  };
  const toggle = (key, values, value) =>
    apply({ [key]: values.includes(value) ? values.filter((v) => v !== value) : [...values, value] });

  // Ticks in one group widen (any of them); groups narrow each other (all groups must match).
  // Each group's counts apply every other group but not itself, so they show what ticking adds.
  const byQuery = query.trim() ? projects.filter((p) => matchesQuery(p, query)) : projects;
  const groups = {
    area: { selected: areas, has: (p, id) => projectsIn([p], id).length > 0 },
    made: { selected: made, has: (p, v) => (p.made ?? []).includes(v) },
    skill: { selected: skills, has: (p, v) => (p.tags ?? []).includes(v) },
  };
  const passes = (p, except) =>
    Object.entries(groups).every(([k, g]) => k === except || !g.selected.length || g.selected.some((v) => g.has(p, v)));
  const results = byQuery.filter((p) => passes(p));
  const countFor = (key) => (value) => byQuery.filter((p) => passes(p, key) && groups[key].has(p, value)).length;
  const activeCount = areas.length + made.length + skills.length + (query.trim() ? 1 : 0);
  const clearAll = () => apply({ area: [], made: [], skill: [], q: "" });

  if (showcase) {
    return (
      <Page id="work" label="Work" meta={plural(projectsIn(projects, routeCategory.id).length)}>
        <Heading as="h1" variant="serif" accent={routeCategory.title} />
        <BusinessShowcase category={routeCategory} projects={projectsIn(projects, routeCategory.id)} />
      </Page>
    );
  }

  const group = (title, key, options, selected, count) => {
    const long = options.length > SHORT + 1;
    const open = expanded[key] || !long;
    // Collapsed: the most common options, plus anything already ticked.
    const shown = open ? options : options.filter((o, i) => i < SHORT || selected.includes(o.value));
    return (
      <fieldset className={s.group}>
        <legend className={s.legend}>{title}</legend>
        {shown.map(({ value, label }) => {
          const n = count(value);
          const checked = selected.includes(value);
          return (
            <label key={value} className={`${s.option} ${!n && !checked ? s.none : ""}`}>
              <input type="checkbox" className={s.box} checked={checked} onChange={() => toggle(key, selected, value)} />
              <span className={s.optionLabel}>{label}</span>
              <span className={s.optionCount}>{n}</span>
            </label>
          );
        })}
        {long && (
          <button type="button" className={s.more} aria-expanded={open} onClick={() => setExpanded((e) => ({ ...e, [key]: !open }))}>
            {open ? "Show fewer" : `Show all ${options.length}`}
          </button>
        )}
      </fieldset>
    );
  };

  return (
    <>
      <Page id="work" label="Work" meta={plural(projects.length)}>
        {single ? (
          <Heading as="h1" variant="serif" accent={single.title} />
        ) : (
          <Heading as="h1" variant="serif" accent="Work">All</Heading>
        )}

        <div className={s.layout}>
          <aside className={s.sidebar} aria-label="Filters">
            <button
              type="button"
              className={s.toggle}
              aria-expanded={panelOpen}
              aria-controls="work-filters"
              onClick={() => setPanelOpen((o) => !o)}
            >
              Filters{activeCount > 0 && <span className={s.badge}>{activeCount}</span>}
              <svg viewBox="0 0 12 12" aria-hidden="true" className={s.chevron}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
            <div id="work-filters" className={`${s.panel} ${panelOpen ? s.open : ""}`}>
              {group("Area", "area", areaOptions.map((c) => ({ value: c.id, label: c.title })), areas, countFor("area"))}
              {group("What I made", "made", madeOptions.map((t) => ({ value: t, label: t })), made, countFor("made"))}
              {group("Skills", "skill", skillOptions.map((t) => ({ value: t, label: t })), skills, countFor("skill"))}
              {activeCount > 0 && (
                <button type="button" className={s.clearAll} onClick={clearAll}>
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          <div className={s.main}>
            <div className={s.search} role="search">
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <svg className={s.icon} viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                id="project-search"
                type="search"
                className={s.input}
                placeholder="Search projects, tools or skills"
                value={query}
                onChange={(e) => apply({ q: e.target.value })}
                autoComplete="off"
                spellCheck="false"
              />
              {query && (
                <button type="button" className={s.clear} onClick={() => apply({ q: "" })}>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Clear search</span>
                </button>
              )}
            </div>

            <p className={s.results} role="status">
              <span className={s.count}>
                {results.length === projects.length ? plural(projects.length) : `${results.length} of ${plural(projects.length)}`}
                {query.trim() && <> for “{query.trim()}”</>}
              </span>
              {single?.audience && <span className={s.hint}>{single.audience}</span>}
            </p>

            {results.length > 0 ? (
              <ProjectIndex projects={results} label="Projects" to={(p) => `#${p.id}`} />
            ) : (
              <div className={s.empty}>
                <p>No projects match these filters.</p>
                <p className={s.emptyHint}>Try removing a filter, or search for a tool like Figma or InDesign.</p>
                <button type="button" className={s.reset} onClick={clearAll}>
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </Page>
      {results.map((p, i) => <ProjectFeature key={p.id} project={p} number={i + 1} headingAs="h2" pageLink />)}
    </>
  );
}
