import type { ReactNode } from "react";

type PageInProps = {
  children: ReactNode;
};

export default function Template({ children }: PageInProps) {
  return <div className="page-in">{children}</div>;
}
