const outPath = "output.ppm";

function encodeText(text: string) {
  return new TextEncoder().encode(text);
}

const MAGIC_NUMBER = "P6";
const SPACE = " ";
const WIDTH = 3456;
const HEIGHT = 2234;
const MAX_COLOR_VAL = 65535;

const headerBuffer = encodeText(
  [
    MAGIC_NUMBER,
    SPACE,
    String(WIDTH),
    SPACE,
    String(HEIGHT),
    SPACE,
    String(MAX_COLOR_VAL),
    SPACE,
  ].join("")
);

type RGB = { r: number; g: number; b: number };
const content: RGB[] = [];
for (let h_i = 0; h_i < HEIGHT; h_i++) {
  for (let w_i = 0; w_i < WIDTH; w_i++) {
    const r = 0;
    const g = (w_i / WIDTH) * MAX_COLOR_VAL;
    const b = (h_i / HEIGHT) * MAX_COLOR_VAL;
    content.push({ r, g, b });
  }
}

const NUM_OF_RGB_VALS = WIDTH * HEIGHT * 3;
const contentBuffer = new Uint16Array(NUM_OF_RGB_VALS);

function splitBits(n: number) {
  return {
    high: (n >> 8) & 0xff,
    low: n & 0xff,
  };
}
for (let i = 0; i < content.length; i++) {
  const offset = i * 3;
  const { r, g, b } = content[i];
  contentBuffer[offset + 0] = r;
  contentBuffer[offset + 1] = g;
  contentBuffer[offset + 2] = b;
}

const data = new Uint8Array(headerBuffer.byteLength + contentBuffer.byteLength);
// header
data.set(headerBuffer, 0);
// content
const CONTENT_BASE_OFFSET = headerBuffer.byteLength;
for (let i = 0; i < contentBuffer.length; i++) {
  const buf16byte = contentBuffer[i];
  const { high, low } = splitBits(buf16byte);
  const byteOffset = CONTENT_BASE_OFFSET + i * 2;
  data[byteOffset + 0] = high;
  data[byteOffset + 1] = low;
}

await Bun.write(outPath, data);
console.log(`wrote image to ${outPath}`);
