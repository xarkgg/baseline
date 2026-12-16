import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/home";
import { I18nProvider } from "@/i18n";
import NotFound from "@/not-found";

describe("Home", () => {
  it("renders the index heading", () => {
    render(
      <I18nProvider>
        <Home />
      </I18nProvider>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Engineering programs and products that set rules for LLMs\./i,
      }),
    ).toBeInTheDocument();
  });

  it("does not list team-member projects as Baseline products", () => {
    render(
      <I18nProvider>
        <Home />
      </I18nProvider>,
    );

    expect(screen.queryByRole("region", { name: /Products/i })).toBeNull();
    expect(document.querySelector(".deck-slide")).toBeNull();
    for (const name of ["Sherwood", "Zac", "Condition", "Exetazo", "Legacy", "Haqi"]) {
      expect(screen.queryByText(name)).toBeNull();
    }
  });
});

describe("NotFound", () => {
  it("renders the 404 graph, copy and a home link", () => {
    render(
      <I18nProvider>
        <NotFound />
      </I18nProvider>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeInTheDocument();
    expect(
      screen.getByText(
        "It's not your fault, It looks like mom has been cleaning our website again so we can't find this page at the moment.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to home/i })).toHaveAttribute("href", "/");
    expect(document.querySelectorAll(".not-found-box")).toHaveLength(175);
  });
});
