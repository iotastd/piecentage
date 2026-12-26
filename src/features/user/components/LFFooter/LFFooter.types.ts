import type { To } from "react-router";

export interface LFFooterProps {
  options: {
    path: To;
    label: string;
  }[];
}
