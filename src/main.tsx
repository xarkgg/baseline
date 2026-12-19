import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Home from "./home";
import NotFound from "./not-found";
import Project from "./project";
import Publications, { PublicationCategoryPage, type PublicationCategoryId } from "./publications";
import Team from "./team";
import CustomMouseCursor from "./components/CustomMouseCursor";
import "./styles.css";
import { I18nProvider } from "./i18n";

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const projectMatch = path.match(/^\/project\/([^/]+)$/);
const publicationMatch = path.match(/^\/publications\/(papers|reports|resources)$/);

function Page() {
  if (path === "/") return <Home />;
  if (projectMatch) return <Project slug={decodeURIComponent(projectMatch[1] ?? "")} />;
  if (path === "/publications" || path === "/resources") return <Publications />;
  if (publicationMatch) return <PublicationCategoryPage category={publicationMatch[1] as PublicationCategoryId} />;
  if (path === "/team") return <Team />;
  return <NotFound />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <CustomMouseCursor />
      <Page />
    </I18nProvider>
  </StrictMode>,
);
