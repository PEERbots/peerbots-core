import type { Meta, StoryObj } from "@storybook/react";
import { BibTeXCitation } from "./BibTeXCitation";

const meta: Meta<typeof BibTeXCitation> = {
  title: "Papers/BibTeXCitation",
  component: BibTeXCitation,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    bibtex: `@inproceedings{peerbots2026facereplication,
  title     = {Replicating Robot Face Design Guidelines},
  author    = {Doe, Jane and Smith, Alex},
  booktitle = {Proceedings of the ACM/IEEE International Conference on Human-Robot Interaction (HRI)},
  year      = {2026}
}`,
  },
};

export const Variations: Story = {
  args: {
    id: "cite-dataset",
    title: "Cite the Open Dataset",
    bibtex: `@misc{peerbots2026dataset,
  title  = {Robot Face Perception Replication Dataset},
  author = {Peerbots Research},
  year   = {2026},
  url    = {https://peerbots.org/research/publications}
}`,
  },
};
