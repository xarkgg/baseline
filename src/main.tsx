import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Home from "./home";
import Project from "./project";
import { Note, Notes } from "./notes";
import Work from "./work";
import Resources from "./resources";
import Contacts from "./contacts";
import Team from "./team";
import CustomMouseCursor from "./components/CustomMouseCursor";
import "./styles.css";
import { I18nProvider } from "./i18n";

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const projectMatch = path.match(/^\/project\/([^/]+)$/);
const noteMatch = path.match(/^\/notes\/([^/]+)$/);

function Page() {
  if (projectMatch) return <Project slug={decodeURIComponent(projectMatch[1] ?? "")} />;
  if (noteMatch) return <Note slug={decodeURIComponent(noteMatch[1] ?? "")} />;
  if (path === "/notes") return <Notes />;
  if (path === "/work") return <Work />;
  if (path === "/resources") return <Resources />;
  if (path === "/contact") return <Contacts />;
  if (path === "/team") return <Team />;
  return <Home />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <CustomMouseCursor />
      <Page />
    </I18nProvider>
  </StrictMode>,
);
