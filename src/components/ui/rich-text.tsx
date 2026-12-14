import { Fragment } from "react";

/** Renders `**phrase**` as a highlighted phrase. Nothing else is parsed. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-medium text-fg">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
