import type { Meta, StoryObj } from "@storybook/react";
import { PaperHeader } from "./PaperHeader";

const meta: Meta<typeof PaperHeader> = {
  title: "Papers/PaperHeader",
  component: PaperHeader,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    venue: "HRI 2026 · Accepted Paper",
    title: "Replicating Robot Face Design Guidelines",
    subtitle:
      "An interactive companion examining how 17 single-feature facial modifications shape human perception and job suitability.",
    authors: [
      { name: "Jane Doe", affiliationIndices: [1], corresponding: true, url: "https://example.org" },
      { name: "Alex Smith", affiliationIndices: [1, 2] },
      { name: "Sam Patel", affiliationIndices: [2] },
    ],
    affiliations: ["Peerbots Research", "Robotics Institute"],
    links: [
      { label: "Paper PDF", href: "#pdf", kind: "pdf" },
      { label: "arXiv", href: "#arxiv", kind: "arxiv" },
      { label: "Code", href: "#code", kind: "code" },
      { label: "Data", href: "#data", kind: "data" },
      { label: "BibTeX", href: "#bibtex", kind: "bibtex" },
    ],
    backLink: {
      label: "All Peerbots Publications",
      href: "https://peerbots.org/research/publications",
    },
  },
};

export const Variations: Story = {
  args: {
    title: "Minimal Preprint Header Without Venue Badge or Back Link",
    authors: [{ name: "Peerbots Research Team" }],
    links: [{ label: "Code", href: "#code", kind: "code" }],
  },
};
