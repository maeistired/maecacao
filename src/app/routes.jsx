import Layout from "./Layout";
import HomePage from "../pages/HomePage";
import WorkPage from "../pages/WorkPage";
import ProjectPage from "../pages/ProjectPage";
import AboutPage from "../pages/AboutPage";
import NotFoundPage from "../pages/NotFoundPage";

/** Site map. Keep in step with scripts/prerender-routes.mjs, which writes a page file for each URL. */
export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "work", element: <WorkPage /> },
      { path: "work/:categoryId", element: <WorkPage /> },
      { path: "projects/:projectId", element: <ProjectPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
