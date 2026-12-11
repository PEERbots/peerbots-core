import type { Meta, StoryObj } from "@storybook/react";
import { PaperSlides } from "./PaperSlides";

const meta: Meta<typeof PaperSlides> = {
  title: "Papers/PaperSlides",
  component: PaperSlides,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Presentation Slides (Google Slides)",
    src: "https://docs.google.com/presentation/d/1exampleSlideDeckId/edit?usp=sharing",
    downloadUrl: "https://example.org/slides.pdf",
    caption:
      "Standard Google Slides share/edit URLs are automatically converted to an embedded 16:9 slide player.",
  },
};

export const Variations: Story = {
  args: {
    title: "Direct Embed URL Without PDF Download",
    src: "https://docs.google.com/presentation/d/1exampleSlideDeckId/embed?start=false&loop=false&delayms=3000",
  },
};
