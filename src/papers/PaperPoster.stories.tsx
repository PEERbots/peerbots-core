import type { Meta, StoryObj } from "@storybook/react";
import { PaperPoster } from "./PaperPoster";

const samplePosterSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#f8fafc"/><rect width="800" height="84" fill="#0f766e"/><text x="40" y="52" font-family="sans-serif" font-size="26" font-weight="bold" fill="#ffffff">Replicating Robot Face Design Guidelines — Conference Poster</text><rect x="40" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/><rect x="288" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/><rect x="536" y="112" width="225" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1"/><text x="152" y="268" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#475569">1. Stimuli (17 Faces)</text><text x="400" y="268" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#475569">2. Likert Results</text><text x="648" y="268" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#475569">3. Job Suitability</text></svg>`,
  );

const meta: Meta<typeof PaperPoster> = {
  title: "Papers/PaperPoster",
  component: PaperPoster,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Conference Poster",
    imageUrl: samplePosterSvg,
    imageAlt: "Preview of the Replicating Robot Face Design Guidelines poster",
    pdfUrl: "https://example.org/poster.pdf",
    caption: "Click the poster image or Download Poster PDF to inspect full-resolution figures.",
  },
};

export const Variations: Story = {
  args: {
    title: "Image-Only Poster Preview",
    imageUrl: samplePosterSvg,
    imageAlt: "Image-only poster preview",
  },
};
