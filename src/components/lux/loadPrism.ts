import type { createPrism, PrismShape } from "./prism";

type Scene = ReturnType<typeof createPrism>;
type Frame = Parameters<Scene["draw"]>;

// Keep the existing WebGL path on desktop and older phones. On small screens
// hand the same shader, geometry and transforms to a worker. Only the latest
// pending frame matters when a finger moves faster than the GPU can draw.
export async function loadPrism(
  node: HTMLCanvasElement,
  shape: PrismShape,
  alive: () => boolean,
  painted: () => void,
): Promise<Scene | undefined> {
  if (
    matchMedia("(max-width: 900px)").matches &&
    typeof Worker !== "undefined" &&
    typeof OffscreenCanvas !== "undefined" &&
    typeof ImageBitmapRenderingContext !== "undefined"
  ) {
    let worker: Worker | undefined;
    try {
      worker = new Worker(new URL("./prism.worker.ts", import.meta.url));
      const render = worker;
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(reject, 3500);
        render.onmessage = () => {
          clearTimeout(timer);
          resolve();
        };
        render.onerror = (event) => {
          event.preventDefault();
          clearTimeout(timer);
          reject();
        };
        render.postMessage({ shape });
      });
      if (!alive()) {
        render.terminate();
        return;
      }
      const display = node.getContext("bitmaprenderer");
      if (!display) throw new Error("No bitmap display");
      let size = 1,
        busy = false,
        shown = false;
      let pending: Frame | undefined;
      function draw(...args: Frame) {
        if (busy) {
          pending = args;
          return;
        }
        busy = true;
        render.postMessage({ args, size });
      }
      render.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
        if (!alive()) {
          data.close();
          return;
        }
        if (node.width !== data.width || node.height !== data.height) {
          node.width = data.width;
          node.height = data.height;
        }
        display.transferFromImageBitmap(data);
        if (!shown) {
          painted();
          shown = true;
        }
        busy = false;
        if (pending) {
          const next = pending;
          pending = undefined;
          draw(...next);
        }
      };
      return {
        resize(n) {
          size = Math.max(1, n);
        },
        draw,
        dispose() {
          render.terminate();
        },
      };
    } catch {
      worker?.terminate();
    }
  }
  if (!alive()) return;
  const { createPrism } = await import("./prism");
  if (!alive()) return;
  const scene = createPrism(node, shape);
  let shown = false;
  return {
    ...scene,
    draw(...args) {
      scene.draw(...args);
      if (!shown) {
        painted();
        shown = true;
      }
    },
  };
}
