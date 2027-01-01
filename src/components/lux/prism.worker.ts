import { createPrism, type PrismShape } from "./prism";

type Frame = Parameters<ReturnType<typeof createPrism>["draw"]>;
type Command = { shape: PrismShape } | { args: Frame; size: number };

let scene: ReturnType<typeof createPrism>;
let surface: OffscreenCanvas;

self.onmessage = (event: MessageEvent<Command>) => {
  const message = event.data;
  if ("shape" in message) {
    surface = new OffscreenCanvas(1, 1);
    scene = createPrism(surface, message.shape);
    self.postMessage("ready");
    return;
  }
  scene.resize(message.size);
  scene.draw(...message.args);
  const frame = surface.transferToImageBitmap();
  self.postMessage(frame, { transfer: [frame] });
};
