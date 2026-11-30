import { useEffect } from "react";

const SITE = "Mae Cacao";

/** Sets the browser tab title: "<title> — Mae Cacao", or the site's default title when title is empty. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Graphic Design Portfolio`;
  }, [title]);
}
