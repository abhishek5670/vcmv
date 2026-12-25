import { ViewTransition } from "react";

/** The <main> of every page. Crossfades with the previous page on navigation. */
export default function PageMain({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main id="main-content">{children}</main>
    </ViewTransition>
  );
}
