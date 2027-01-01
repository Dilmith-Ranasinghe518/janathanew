import React from 'react';

/** Internal link. Laravel renders every page, so this is a normal page load. */
export default function Link(props: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...props} />;
}
