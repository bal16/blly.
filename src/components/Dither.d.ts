import type { CSSProperties, ReactElement } from "react";

export type DitherColor = string | [number, number, number];
export type DitherMode =
  | "bayer"
  | "bayer4"
  | "bayer2"
  | "halftone"
  | "lines"
  | "crosshatch"
  | "noise"
  | "none";
export type DitherMouseEffect = "erase" | "reveal" | "ripple";

export interface DitherProps {
  waveSpeed?: number;
  waveFrequency?: number;
  waveAmplitude?: number;
  waveColor?: DitherColor;
  backgroundColor?: DitherColor | "transparent";
  colorNum?: number;
  pixelSize?: number;
  disableAnimation?: boolean;
  enableMouseInteraction?: boolean;
  mouseRadius?: number;
  ditherMode?: DitherMode;
  palette?: string[];
  scale?: number;
  contrast?: number;
  brightness?: number;
  mouseEffect?: DitherMouseEffect;
  mouseStrength?: number;
  trail?: number;
  clickRipple?: boolean;
  intro?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

export default function Dither(props: DitherProps): ReactElement;
