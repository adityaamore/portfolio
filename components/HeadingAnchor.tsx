import type { ReactNode } from 'react';

type HeadingAnchorProps = {
  id: string;
  children: ReactNode;
};

export default function HeadingAnchor({ id, children }: HeadingAnchorProps) {
  return (
    <h2 id={id}>
      <a className="heading-anchor" href={`#${id}`} aria-label={`Link to ${id}`}>
        #
      </a>
      {children}
    </h2>
  );
}
