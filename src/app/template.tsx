import type { ReactNode } from "react";

/** Re-mounts on every navigation so each page eases in (see .ios-page). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="ios-page">{children}</div>;
}
