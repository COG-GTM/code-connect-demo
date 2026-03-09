import { Card, CardHeader, CardBody, CardFooter } from "./Card";
import figma from "@figma/code-connect";

figma.connect(
  Card,
  // TODO: Replace CARD_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=CARD_NODE_ID",
  {
    props: {
      children: figma.boolean("Footer", {
        true: figma.children(["Card Header", "Card Body", "Card Footer"]),
        false: figma.children(["Card Header", "Card Body"]),
      }),
    },
    example: (props) => <Card>{props.children}</Card>,
  }
);

figma.connect(
  CardHeader,
  // TODO: Replace CARD_HEADER_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=CARD_HEADER_NODE_ID",
  {
    props: {
      title: figma.string("Title"),
      subtitle: figma.string("Subtitle"),
    },
    example: ({ title, subtitle }) => (
      <CardHeader title={title} subtitle={subtitle} />
    ),
  }
);

figma.connect(
  CardBody,
  // TODO: Replace CARD_BODY_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=CARD_BODY_NODE_ID",
  {
    props: {
      children: figma.children("*"),
    },
    example: (props) => <CardBody>{props.children}</CardBody>,
  }
);

figma.connect(
  CardFooter,
  // TODO: Replace CARD_FOOTER_NODE_ID with the actual Figma node ID
  "https://www.figma.com/file/SS2xN8AagXT0ofpo8PNIp9?node-id=CARD_FOOTER_NODE_ID",
  {
    props: {
      children: figma.children(["Button"]),
    },
    example: (props) => <CardFooter>{props.children}</CardFooter>,
  }
);
