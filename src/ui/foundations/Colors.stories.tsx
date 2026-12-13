import type { Meta, StoryObj } from "@storybook/react";
import {
  PEERBOTS_COLOR_MAP,
  PEERBOTS_FONT_COLOR_MAP,
  type PeerbotsColor,
} from "../forms/PeerbotsColorSelector";
import { CopyButton } from "../patterns/CopyButton";

const meta: Meta = {
  title: "Foundations/Colors",
  tags: ["autodocs"],
};

export default meta;

const CONTROLLER_COLORS = Object.keys(PEERBOTS_COLOR_MAP) as PeerbotsColor[];

export const Variations: StoryObj = {
  render: () => (
    <div className="pb:flex pb:flex-col pb:gap-8 pb:p-6 pb:bg-white pb:max-w-5xl">
      <div>
        <h3 className="pb:text-sm pb:font-bold pb:text-black pb:uppercase pb:tracking-wider pb:border-b pb:pb-2 pb:mb-4">
          Peerbots Canonical Brand Palette
        </h3>
        <p className="pb:text-xs pb:text-gray-700 pb:mb-4">
          Primary brand colors used across the marketing website, competition runner, and core apps.
        </p>
        <div className="pb:grid pb:grid-cols-2 pb:sm:grid-cols-3 pb:md:grid-cols-4 pb:gap-4">
          <ColorItem name="Peerbots Teal" hex="#5fc7cc" variable="var(--pb-color-peerbots-teal)" role="Primary brand accent" />
          <ColorItem name="Peerbots Pink" hex="#e96c8a" variable="var(--pb-color-peerbots-pink)" role="Secondary brand accent & highlights" />
          <ColorItem name="Dark Teal" hex="#0f766e" variable="var(--pb-color-peerbots-darkteal)" role="High-contrast interactive teal" />
          <ColorItem name="Dark Blue" hex="#2e3a59" variable="var(--pb-color-peerbots-darkblue)" role="Deep brand background / headings" />
          <ColorItem name="Olive" hex="#82871f" variable="var(--pb-color-peerbots-olive)" role="Tertiary earth accent" />
          <ColorItem name="Dark Neutral" hex="#1a1a1a" variable="var(--pb-color-peerbots-dark)" role="Headings and dark surfaces" />
          <ColorItem name="Light Neutral" hex="#f8f9fa" variable="var(--pb-color-peerbots-light)" role="Page & card subtle fills" />
        </div>
      </div>

      <div>
        <h3 className="pb:text-sm pb:font-bold pb:text-black pb:uppercase pb:tracking-wider pb:border-b pb:pb-2 pb:mb-4">
          Application & Controller Tokens
        </h3>
        <p className="pb:text-xs pb:text-gray-700 pb:mb-4">
          High-energy functional tokens used for controller buttons, sliders, and form active states.
        </p>
        <div className="pb:grid pb:grid-cols-2 pb:sm:grid-cols-3 pb:md:grid-cols-4 pb:gap-4">
          <ColorItem name="Primary (Electric)" hex="#46d9d9" variable="var(--pb-color-primary)" role="Controller buttons & active toggles" />
          <ColorItem name="Dark Primary" hex="#0f766e" variable="var(--pb-color-dark-primary)" role="Hover state for electric primary" />
          <ColorItem name="Secondary (Pink)" hex="#e86e8a" variable="var(--pb-color-secondary)" role="Secondary actions & badges" />
          <ColorItem name="Accent Lime" hex="#d9e021" variable="var(--pb-color-accent)" role="High-energy accent" />
          <ColorItem name="Accent Lime (HC)" hex="#c4cc24" variable="var(--pb-color-accent-hc)" role="High-contrast lime accent" />
          <ColorItem name="Accent Two (Blue)" hex="#4273ff" variable="var(--pb-color-accent-two)" role="Interactive blue accent" />
          <ColorItem name="Accent Two (HC)" hex="#516eb5" variable="var(--pb-color-accent-two-hc)" role="High-contrast blue accent" />
          <ColorItem name="Accent Three (Teal)" hex="#3f8588" variable="var(--pb-color-accent-three)" role="Tertiary muted teal accent" />
          <ColorItem name="Danger" hex="#e86e8a" variable="var(--pb-color-danger)" role="Destructive alerts and buttons" />
          <ColorItem name="Sidebar BG" hex="#f9ffff" variable="var(--pb-sidebar-bg)" role="App shell sidebar background" />
          <ColorItem name="Light BG" hex="#d8e7eb" variable="var(--pb-color-light-bg)" role="Soft container backdrop" />
        </div>
      </div>

      <div>
        <h3 className="pb:text-sm pb:font-bold pb:text-black pb:uppercase pb:tracking-wider pb:border-b pb:pb-2 pb:mb-4">
          Controller &amp; Robot Face Palette
        </h3>
        <p className="pb:text-xs pb:text-gray-700 pb:mb-4">
          Canonical 11-color named palette (<code>PEERBOTS_COLOR_MAP</code>) with WCAG AA paired text colors (<code>PEERBOTS_FONT_COLOR_MAP</code>) used for controller buttons and robot face screens.
        </p>
        <div className="pb:grid pb:grid-cols-2 pb:sm:grid-cols-3 pb:md:grid-cols-4 pb:gap-4">
          {CONTROLLER_COLORS.map((colorName) => (
            <ColorItem
              key={colorName}
              name={colorName}
              hex={PEERBOTS_COLOR_MAP[colorName]}
              textColor={PEERBOTS_FONT_COLOR_MAP[colorName]}
              role="Controller button & robot face fill"
            />
          ))}
        </div>
      </div>
    </div>
  ),
};

function ColorItem({
  name,
  hex,
  variable,
  role,
  textColor,
}: {
  name: string;
  hex: string;
  variable?: string;
  role: string;
  textColor?: string;
}) {
  return (
    <div className="pb:flex pb:flex-col pb:gap-2 pb:p-3 pb:rounded-xl pb:border pb:border-gray-100 pb:bg-gray-50/50">
      <div
        className="pb:h-16 pb:w-full pb:rounded-lg pb:shadow-xs pb:border pb:border-black/5 pb:flex pb:items-end pb:justify-end pb:p-2"
        style={{ backgroundColor: variable ?? hex }}
      >
        {textColor && (
          <span
            className="pb:text-xs pb:font-bold pb:leading-none"
            style={{ color: textColor }}
            aria-hidden="true"
          >
            Aa
          </span>
        )}
      </div>
      <div className="pb:flex pb:flex-col pb:gap-1">
        <span className="pb:text-xs pb:font-bold pb:text-gray-900">{name}</span>
        <div className="pb:flex pb:items-center pb:justify-between pb:gap-1">
          <code className="pb:text-xs pb:font-mono pb:font-semibold pb:text-gray-900 pb:bg-white pb:px-1.5 pb:py-0.5 pb:rounded pb:border pb:border-gray-200 pb:select-all">
            {hex}
          </code>
          <CopyButton
            value={hex}
            isIconOnly
            size="xs"
            variant="ghost"
            aria-label={`Copy ${name} hex ${hex}`}
          />
        </div>
        <span className="pb:text-[11px] pb:text-gray-700">{role}</span>
        {variable && (
          <code
            className="pb:text-[10px] pb:text-gray-600 pb:font-mono pb:truncate"
            title={variable}
          >
            {variable}
          </code>
        )}
        {textColor && (
          <span className="pb:text-[10px] pb:text-gray-600 pb:font-mono">
            Text: <code className="pb:select-all">{textColor}</code>
          </span>
        )}
      </div>
    </div>
  );
}
