import { Avatar } from "./Avatar";
import figma from "@figma/code-connect";

figma.connect(
  Avatar,
  // TODO: Replace AVATAR_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=AVATAR_NODE_ID",
  {
    props: {
      name: figma.string("Name"),
      size: figma.enum("Size", {
        Small: "small",
        Large: "large",
      }),
      status: figma.enum("Status", {
        Online: "online",
        Offline: "offline",
        Busy: "busy",
      }),
    },
    example: ({ name, size, status }) => (
      <Avatar name={name} size={size} status={status} />
    ),
  }
);
