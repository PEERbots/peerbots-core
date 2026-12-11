import type { Meta, StoryObj } from "@storybook/react";
import { PaperAbstract } from "./PaperAbstract";

const meta: Meta<typeof PaperAbstract> = {
  title: "Papers/PaperAbstract",
  component: PaperAbstract,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tldr: "Single-feature robot face edits replicate with high cross-study agreement (r = .84) across 112 condition–scale pairs.",
    keywords: [
      "Social Robotics",
      "Robot Faces",
      "Replication Study",
      "Human-Robot Interaction",
    ],
    children: (
      <>
        <p className="pb:m-0">
          Screen-based robot faces are widely used in social robotics, yet small visual
          choices—removing a mouth or pupils, lowering eyelids, or adding rosy cheeks—can
          strongly shift how people perceive a robot&apos;s personality and suitable roles.
        </p>
        <p className="pb:m-0">
          In this study, we replicate a 17-condition single-feature robot face design
          experiment using modern 3D expressive faces across seven 5-point Likert perception
          scales and eight job suitability categories.
        </p>
      </>
    ),
  },
};

export const Variations: Story = {
  args: {
    title: "Executive Summary",
    children: (
      <p className="pb:m-0">
        Minimal abstract variant without a TL;DR banner or keyword chips, suitable for short
        extended abstracts or workshop papers.
      </p>
    ),
  },
};
