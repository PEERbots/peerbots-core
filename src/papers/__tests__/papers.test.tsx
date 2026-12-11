import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import axe from "axe-core";
import {
  BibTeXCitation,
  FigureCard,
  KeyFindingCallout,
  PaperAbstract,
  PaperAcknowledgments,
  PaperHeader,
  PaperLayout,
  PaperPoster,
  PaperSlides,
  PaperTeaser,
  PaperVideo,
} from "../index";

describe("Papers (@peerbots/core/papers)", () => {
  it("renders full paper layout with org-logo affiliations, teaser, abstract, media embeds, acknowledgments, BibTeX copy, and zero axe violations", async () => {
    const { container } = render(
      <PaperLayout
        sections={[
          { id: "abstract", label: "Abstract" },
          { id: "results", label: "Results" },
          { id: "video", label: "Video" },
          { id: "poster", label: "Poster" },
          { id: "slides", label: "Slides" },
          { id: "acknowledgments", label: "Acknowledgments" },
        ]}
        header={
          <PaperHeader
            venue="HRI 2026 · Accepted Paper"
            title="Replicating Robot Face Design Guidelines"
            subtitle="An interactive companion exploring 17 facial features across 7 perception scales."
            authors={[
              {
                name: "Jane Doe",
                affiliationIndices: [1],
                equalContribution: true,
                corresponding: true,
              },
              {
                name: "Alex Smith",
                affiliationIndices: [1, 2],
                equalContribution: true,
                url: "https://example.org",
              },
            ]}
            affiliations={[
              {
                name: "Peerbots Research",
                logoUrl: "https://example.org/peerbots.svg",
                url: "https://peerbots.org",
              },
              "Robotics Institute",
            ]}
            links={[
              { label: "Paper PDF", href: "https://example.org/paper.pdf", kind: "pdf" },
              { label: "BibTeX", href: "#bibtex", kind: "bibtex" },
            ]}
            backLink={{
              label: "All Peerbots Publications",
              href: "https://peerbots.org/research/publications",
            }}
          />
        }
        footer={<span>Peerbots Research</span>}
      >
        <PaperTeaser caption="Hero teaser caption.">
          <div>Teaser graphic</div>
        </PaperTeaser>

        <PaperAbstract
          tldr="High cross-study agreement across 112 pairs."
          keywords={["HRI", "Robot Faces"]}
        >
          <p>Full academic abstract paragraph.</p>
        </PaperAbstract>

        <KeyFindingCallout title="High Cross-Study Agreement">
          Baseline-relative effects replicated with Pearson r = .84 across 112 pairs.
        </KeyFindingCallout>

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

        <PaperVideo src="https://www.youtube.com/watch?v=dQw4w9WgXcQ" />

        <PaperPoster
          imageUrl="https://example.org/poster.png"
          imageAlt="Conference poster image"
          pdfUrl="https://example.org/poster.pdf"
        />

        <PaperSlides
          src="https://docs.google.com/presentation/d/1exampleSlideDeck/edit"
          downloadUrl="https://example.org/slides.pdf"
        />

        <PaperAcknowledgments
          grants={["NSF-2026"]}
          sponsors={[
            {
              name: "Peerbots Foundation",
              logoUrl: "https://example.org/sponsor.svg",
            },
          ]}
        >
          <p>Thanks to our participants and reviewers.</p>
        </PaperAcknowledgments>

        <BibTeXCitation
          bibtex={`@inproceedings{peerbots2026faces,\n  title={Replicating Robot Face Design Guidelines}\n}`}
        />
      </PaperLayout>,
    );

    expect(
      screen.getByRole("heading", { name: "Replicating Robot Face Design Guidelines" }),
    ).toBeInTheDocument();
    expect(screen.getByAltText("Peerbots Research logo")).toBeInTheDocument();
    expect(screen.getByAltText("Peerbots Foundation logo")).toBeInTheDocument();
    expect(screen.getByText("NSF-2026")).toBeInTheDocument();
    expect(screen.getByTitle("Video Presentation")).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    );
    expect(screen.getByTitle("Presentation Slides")).toHaveAttribute(
      "src",
      "https://docs.google.com/presentation/d/1exampleSlideDeck/embed?start=false&loop=false&delayms=3000",
    );
    expect(screen.getByAltText("Conference poster image")).toBeInTheDocument();

    const copyBtn = screen.getByRole("button", { name: /Copy BibTeX/i });
    fireEvent.click(copyBtn);
    expect(await screen.findByText("Copied!")).toBeInTheDocument();

    const axeResults = await axe.run(container, { iframes: false });
    expect(axeResults.violations).toEqual([]);
  });
});
