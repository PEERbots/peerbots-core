import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import axe from "axe-core";
import {
  BibTeXCitation,
  FigureCard,
  KeyFindingCallout,
  PaperHeader,
  PaperLayout,
} from "../index";

describe("Papers (@peerbots/core/papers)", () => {
  it("renders full paper layout with header, figure card, callout, BibTeX copy, and zero axe violations", async () => {
    const { container } = render(
      <PaperLayout
        sections={[
          { id: "abstract", label: "Abstract" },
          { id: "results", label: "Results" },
        ]}
        header={
          <PaperHeader
            venue="HRI 2026 · Accepted Paper"
            title="Replicating Robot Face Design Guidelines"
            subtitle="An interactive companion exploring 17 facial features across 7 perception scales."
            authors={[
              { name: "Jane Doe", affiliationIndices: [1], corresponding: true },
              { name: "Alex Smith", affiliationIndices: [1, 2], url: "https://example.org" },
            ]}
            affiliations={["Peerbots Research", "Robotics Institute"]}
            links={[
              { label: "Paper PDF", href: "https://example.org/paper.pdf", kind: "pdf" },
              { label: "BibTeX", href: "#bibtex", kind: "bibtex" },
            ]}
            backLink={{ label: "All Peerbots Publications", href: "https://peerbots.org/research/publications" }}
          />
        }
        footer={<span>Peerbots Research</span>}
      >
        <section id="abstract">
          <KeyFindingCallout title="High Cross-Study Agreement">
            Baseline-relative effects replicated with Pearson r = .84 across 112 pairs.
          </KeyFindingCallout>
        </section>

        <section id="results">
          <FigureCard
            id="fig-1"
            figureNumber="Figure 1"
            title="Sample Interactive Figure"
            caption="Interactive figure caption."
          >
            <div>Chart placeholder</div>
          </FigureCard>
        </section>

        <BibTeXCitation
          bibtex={`@inproceedings{peerbots2026faces,\n  title={Replicating Robot Face Design Guidelines}\n}`}
        />
      </PaperLayout>,
    );

    expect(
      screen.getByRole("heading", { name: "Replicating Robot Face Design Guidelines" }),
    ).toBeInTheDocument();
    expect(screen.getByText("HRI 2026 · Accepted Paper")).toBeInTheDocument();
    expect(screen.getByText("Figure 1")).toBeInTheDocument();

    const copyBtn = screen.getByRole("button", { name: /Copy BibTeX/i });
    fireEvent.click(copyBtn);
    expect(await screen.findByText("Copied!")).toBeInTheDocument();

    const axeResults = await axe.run(container);
    expect(axeResults.violations).toEqual([]);
  });
});
