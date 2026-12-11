import type { Meta, StoryObj } from "@storybook/react";
import { PaperAcknowledgments } from "./PaperAcknowledgments";

const peerbotsLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#0f766e"/><circle cx="10" cy="12" r="2.5" fill="#fff"/><circle cx="18" cy="12" r="2.5" fill="#fff"/><path d="M9 18 Q14 22 19 18" stroke="#5fc7cc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  );

const sponsorLogoSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="6" fill="#2e3a59"/><circle cx="14" cy="14" r="7" fill="none" stroke="#5fc7cc" stroke-width="2.5"/><circle cx="14" cy="14" r="2.5" fill="#e86e8a"/></svg>`,
  );

const meta: Meta<typeof PaperAcknowledgments> = {
  title: "Papers/PaperAcknowledgments",
  component: PaperAcknowledgments,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    grants: ["NSF-IIS-2026001", "Peerbots Fellowship"],
    sponsors: [
      {
        name: "Peerbots Foundation",
        logoUrl: peerbotsLogoSvg,
        url: "https://peerbots.org",
      },
      {
        name: "National Science Partner",
        logoUrl: sponsorLogoSvg,
      },
    ],
    children: (
      <p className="pb:m-0">
        We thank all study participants for their thoughtful feedback on the robot face
        stimuli, as well as the open-source contributors behind Vizij and Peerbots. This
        study was approved under IRB Protocol #2026-014.
      </p>
    ),
  },
};

export const Variations: Story = {
  args: {
    title: "Funding & Ethics Statement",
    children: (
      <p className="pb:m-0">
        Minimal acknowledgments variant without grant badges or sponsor logos.
      </p>
    ),
  },
};
