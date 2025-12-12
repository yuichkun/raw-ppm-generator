# raw-ppm-generator

A TypeScript project that demonstrates how to manually construct a PPM (Portable Pixel Map) image from raw pixel data, without using any image processing libraries.

![Screenshot](./screenshot.png)

## Overview

This project creates a PPM image file by manually:
1. Constructing the PPM header with magic number, dimensions, and color depth
2. Generating RGB pixel data programmatically
3. Writing the binary data in the correct byte order (big-endian for 16-bit values)

The generated image displays a gradient pattern where:
- **Red channel**: 0 (constant)
- **Green channel**: Increases from left to right (0 to max)
- **Blue channel**: Increases from top to bottom (0 to max)

## PPM Format Details

The code generates a **P6 (binary PPM)** format image with the following specifications:

| Property | Value |
|----------|-------|
| Magic Number | P6 |
| Width | 3456 pixels |
| Height | 2234 pixels |
| Max Color Value | 65535 (16-bit color depth) |
| Total Pixels | 7,720,704 |

### File Structure

```
[Header: "P6 3456 2234 65535 "]
[Pixel Data: RGB values as big-endian 16-bit integers]
```

Each pixel consists of 3 color channels (R, G, B), each stored as a 2-byte big-endian value.

## Requirements

- [Bun](https://bun.sh/) runtime

## Installation

```bash
bun install
```

## Usage

Run the script to generate the PPM image:

```bash
bun run app.ts
```

This creates `output.ppm` in the project directory.

## Viewing the Output

PPM files can be opened with:
- **macOS**: Preview, GIMP, ImageMagick
- **Linux**: GIMP, ImageMagick, feh, Eye of GNOME
- **Windows**: GIMP, IrfanView, ImageMagick

To convert to a more common format using ImageMagick:

```bash
convert output.ppm output.png
```

## How It Works

### 1. Header Construction

The PPM header is encoded as ASCII text:
```typescript
const headerBuffer = encodeText(
  [MAGIC_NUMBER, SPACE, String(WIDTH), SPACE, String(HEIGHT), SPACE, String(MAX_COLOR_VAL), SPACE].join("")
);
```

### 2. Pixel Generation

Each pixel's color is calculated based on its position:
```typescript
for (let h_i = 0; h_i < HEIGHT; h_i++) {
  for (let w_i = 0; w_i < WIDTH; w_i++) {
    const r = 0;
    const g = (w_i / WIDTH) * MAX_COLOR_VAL;
    const b = (h_i / HEIGHT) * MAX_COLOR_VAL;
    content.push({ r, g, b });
  }
}
```

### 3. Big-Endian Byte Ordering

16-bit values are split into high and low bytes for proper big-endian storage:
```typescript
function splitBits(n: number) {
  return {
    high: (n >> 8) & 0xff,
    low: n & 0xff,
  };
}
```

## Project Structure

```
make-image-manually/
├── app.ts           # Main script
├── package.json     # Dependencies and project config
├── tsconfig.json    # TypeScript configuration
└── README.md        # This file
```

## License

MIT
