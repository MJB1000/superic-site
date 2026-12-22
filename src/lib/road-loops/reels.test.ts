import { afterEach, expect, it, vi } from "vitest";
import { LOOP_SECONDS, reels } from "./reels";

/** A 2D context that writes down every paint call instead of painting. */
function recorder(log: string[], canvas: unknown) {
  let fill = "";
  return {
    canvas,
    set fillStyle(v: string) { fill = v; },
    fillRect: (...a: number[]) => log.push(`${fill}|${a.join()}`),
    drawImage: (_: unknown, ...a: number[]) => log.push(`img|${a.join()}`),
    clearRect() {}, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {},
  };
}

afterEach(() => vi.restoreAllMocks());

it("the reels loop paints exactly the same frame one loop later", () => {
  const log: string[] = [];
  const contexts = new WeakMap<object, unknown>();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
    if (!contexts.has(this)) contexts.set(this, recorder(log, this));
    return contexts.get(this) as never;
  });
  const main = recorder(log, { width: 413, height: 180 });
  const frame = (t: number) => {
    log.length = 0;
    reels(main, 413, 180, t, 297);
    return log.join("\n");
  };
  for (let t = 0.013; t < LOOP_SECONDS; t += 0.61) frame(t); // fill the caches of art that never moves
  for (let t = 0.013; t < LOOP_SECONDS; t += 0.61) {
    const now = frame(t);
    expect(now.length).toBeGreaterThan(1000);
    expect(frame(t + LOOP_SECONDS) === now, `t=${t.toFixed(2)}`).toBe(true);
  }
});
