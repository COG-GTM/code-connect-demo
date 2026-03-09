import { Chip } from "./Chip";
import figma from "@figma/code-connect";

figma.connect(
  Chip,
  // TODO: Replace CHIP_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=CHIP_NODE_ID",
  {
    props: {
      label: figma.string("Label"),
      icon: figma.boolean("Icon", {
        true: figma.instance("↳ Icon Instance"),
        false: undefined,
      }),
      variant: figma.enum("Variant", {
        Success: "success",
        Error: "error",
        Info: "info",
      }),
      size: figma.enum("Size", {
        Small: "small",
      }),
      dismissible: figma.boolean("Dismissible"),
    },
    example: ({ label, icon, variant, size, dismissible }) => (
      <Chip
        label={label}
        icon={icon}
        variant={variant}
        size={size}
        dismissible={dismissible}
      />
    ),
    links: [{ url: "https://storybookjs.org", name: "Storybook" }],
  }
);
