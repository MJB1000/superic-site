/** Types for the road loops (plain JS canvas scenes, one per section header). */
export type RoadLoopScene = "build" | "city" | "reels" | "map";

declare class RoadLoop {
  /** `focus` is where the scene's subject sits across the canvas, 0..1. */
  constructor(canvas: HTMLCanvasElement, scene: RoadLoopScene, options?: { focus?: number });
  setFocus(focus: number): void;
  destroy(): void;
}

export default RoadLoop;
