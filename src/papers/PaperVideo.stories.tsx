import type { Meta, StoryObj } from "@storybook/react";
import { PaperVideo } from "./PaperVideo";

const meta: Meta<typeof PaperVideo> = {
  title: "Papers/PaperVideo",
  component: PaperVideo,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "3-Minute Conference Talk",
    src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    caption:
      "Standard YouTube watch links are automatically converted to privacy-enhanced youtube-nocookie.com embeds.",
  },
};

export const Variations: Story = {
  args: {
    title: "Direct MP4 Video Demo",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    caption: "Direct MP4/WebM files render in a native HTML5 video player with caption track support.",
  },
};
