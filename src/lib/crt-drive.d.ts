/** Types for crt-drive.js (plain JS canvas effect: 8-bit night drive on a CRT tube). */
export interface CRTDriveOptions {
  tint?: "mono" | "green" | "amber" | "blue";
  /** Pixel size in logical px; bigger is chunkier. */
  grain?: number;
  /** 0..1 amount of TV snow mixed over the scene. */
  noise?: number;
  /** Drive speed multiplier. */
  speed?: number;
  fps?: number;
  scanlines?: boolean;
  rollbar?: boolean;
}

declare class CRTDrive {
  constructor(canvas: HTMLCanvasElement, options?: CRTDriveOptions);
  start(): void;
  stop(): void;
  resize(): void;
  setConfig(partial: CRTDriveOptions): void;
  destroy(): void;
}

export default CRTDrive;
