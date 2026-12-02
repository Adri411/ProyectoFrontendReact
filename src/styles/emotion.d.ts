import "@emotion/react";
import type { theme } from "./theme";

type Tema = typeof theme;

declare module "@emotion/react" {
  export interface Theme extends Tema {}
}
