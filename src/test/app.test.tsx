import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/home";
import { I18nProvider } from "@/i18n";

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
        name: /A reference line,\s*and the guardrails that hold it\./i,
      }),
    ).toBeInTheDocument();
  });

  it("shows the empty state while the catalogue is empty", () => {
    render(
      <I18nProvider>
        <Home />
      </I18nProvider>,
    );

    expect(screen.getByText(/Nothing is listed yet/i)).toBeInTheDocument();
  });
});
