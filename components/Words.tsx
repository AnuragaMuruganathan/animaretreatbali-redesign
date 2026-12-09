import { Fragment, type ElementType, type ReactNode } from "react";

type Props = { as?: ElementType; className?: string; id?: string; children: string; accent?: string };

/**
 * Heading split into words; each word rises inside its own clipped box
 * (animated by <Reveal/>). Motion never leaves the line box.
 * `accent` wraps a phrase of the text in <em>.
 */
export default function Words({ as: Tag = "h2", className, id, children, accent }: Props) {
  const render = (text: string, em: boolean): ReactNode[] =>
    text.split(/\s+/).filter(Boolean).map((w, i) => (
      <Fragment key={`${em}-${i}-${w}`}>
        <span className="wr-word">
          <span className="wr-inner">{em ? <em>{w}</em> : w}</span>
        </span>{" "}
      </Fragment>
    ));

  let parts: ReactNode[];
  if (accent && children.includes(accent)) {
    const [a, b] = children.split(accent);
    parts = [...render(a, false), ...render(accent, true), ...render(b, false)];
  } else {
    parts = render(children, false);
  }
  return (
    <Tag className={className} id={id} data-words="" aria-label={children}>
      <span aria-hidden="true">{parts}</span>
    </Tag>
  );
}
