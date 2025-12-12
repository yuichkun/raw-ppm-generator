const outPath = "output.ppm"; // 出力したいパス（相対でも絶対でも OK）

const MAGIC_NUMBER = "P6";

const buffer = new TextEncoder().encode(MAGIC_NUMBER);
const data = new Uint8Array(buffer.length);
data.set(buffer, 0);

await Bun.write(outPath, data);
console.log(`wrote image to ${outPath}`);
