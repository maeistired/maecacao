import { useEffect, useState } from "react";
import { loadProjects, saveProjects, normalize } from "./storage";

const newId = () => crypto.randomUUID().slice(0, 8);

export function useProjects(seed) {
  const [projects, setProjects] = useState(() => loadProjects(seed));
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    setSaveFailed(!saveProjects(projects, seed));
  }, [projects, seed]);

  const add = (data) => setProjects((list) => [...list, { ...data, id: newId() }]);

  const update = (id, data) =>
    setProjects((list) => list.map((p) => (p.id === id ? { ...p, ...data, id } : p)));

  const remove = (id) => setProjects((list) => list.filter((p) => p.id !== id));

  const move = (id, delta) =>
    setProjects((list) => {
      const from = list.findIndex((p) => p.id === id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= list.length) return list;
      const next = [...list];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });

  const reset = () => setProjects(seed.map(normalize));

  return { projects, add, update, remove, move, reset, saveFailed };
}
