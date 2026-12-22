// Small grayscale GIF89a writer for the microscope's rocking stage.
// A palette of 128 grays starts LZW at 8 bits per code. Clear the dictionary
// every 126 literals so the stream stays byte aligned without a GIF library.
export function tiltGif(render) {
  const canvas = document.createElement("canvas");
  const width = canvas.width = 288;
  const height = canvas.height = 216;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const word = n => [n & 255, n >> 8];
  const bytes = (...values) => Uint8Array.from(values);
  const palette = new Uint8Array(128 * 3);
  for (let i = 0; i < 128; i++) palette.fill(Math.round(i * 255 / 127), 3 * i, 3 * i + 3);
  const parts = [
    "GIF89a", bytes(...word(width), ...word(height), 0xf6, 0, 0), palette,
    bytes(0x21, 0xff, 11), "NETSCAPE2.0", bytes(3, 1, 0, 0, 0)
  ];
  const header = bytes(0x21, 0xf9, 4, 4, ...word(12), 0, 0,
    0x2c, 0, 0, 0, 0, ...word(width), ...word(height), 0, 7);
  for (let i = 0; i < 18; i++) {
    render(ctx, 18 * Math.sin(i * 2 * Math.PI / 18));
    const { data } = ctx.getImageData(0, 0, width, height);
    const count = width * height;
    const frame = new Uint8Array(count + 2 * Math.ceil(count / 126));
    let offset = 0;
    for (let p = 0; p < count; p += 126) {
      const length = Math.min(126, count - p);
      frame[offset++] = 1 + length;
      frame[offset++] = 128;
      for (let j = 0; j < length; j++) frame[offset++] = data[(p + j) * 4] >> 1;
    }
    parts.push(header, frame, bytes(1, 129, 0));
  }
  parts.push(bytes(0x3b));
  return new Blob(parts, { type: "image/gif" });
}
