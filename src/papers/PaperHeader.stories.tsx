import type { Meta, StoryObj } from "@storybook/react";
import { PaperHeader } from "./PaperHeader";

const peerbotsLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#0f766e"/><circle cx="10" cy="12" r="2.5" fill="#fff"/><circle cx="18" cy="12" r="2.5" fill="#fff"/><path d="M9 18 Q14 22 19 18" stroke="#5fc7cc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  );

const universityLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#2e3a59"/><path d="M14 5 L24 10 L14 15 L4 10 Z" fill="#e86e8a"/><path d="M8 13 V20 C8 22 20 22 20 20 V13" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
  );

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
      {
        name: "Jane Doe",
        affiliationIndices: [1],
        equalContribution: true,
        corresponding: true,
        url: "https://example.org",
      },
      {
        name: "Alex Smith",
        affiliationIndices: [1, 2],
        equalContribution: true,
        url: "https://example.org",
      },
      { name: "Sam Patel", affiliationIndices: [2] },
    ],
    affiliations: [
      {
        name: "Peerbots Research",
        logoUrl: peerbotsLogoSvg,
        url: "https://peerbots.org",
      },
      {
        name: "Robotics Institute",
        logoUrl: universityLogoSvg,
      },
    ],
    links: [
      { label: "Paper PDF", href: "#pdf", kind: "pdf" },
      { label: "arXiv", href: "#arxiv", kind: "arxiv" },
      { label: "Code", href: "#code", kind: "code" },
      { label: "Data", href: "#data", kind: "data" },
      { label: "Video", href: "#video", kind: "video" },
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
    align: "left",
    title: "Left-Aligned Preprint Header with Plain-Text Affiliations",
    authors: [{ name: "Peerbots Research Team", affiliationIndices: [1] }],
    affiliations: ["Peerbots Research"],
    links: [{ label: "Code", href: "#code", kind: "code" }],
  },
};
