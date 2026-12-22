// Used by the offline reader and the static book printer. Offsets count
// UTF-16 code units in the final displayed text, never in the backup HTML.
globalThis.stayTuneRuns = function* (block, lang) {
  const text = block[lang] || block.ko || "";
  let offset = 0;
  for (const [start, end, marks] of block[lang + "Marks"] || []) {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < offset || end <= start || end > text.length) {
      throw new Error("Invalid emphasis range");
    }
    if (start > offset) yield [text.slice(offset, start), []];
    const wrappers = marks.split(" ").map(mark => {
      if (["strong", "em", "u", "sup"].includes(mark)) return [mark, ""];
      if (/^ink-(?:blue|slate|purple|small|note|large|display)$/.test(mark)) return ["span", mark];
      throw new Error("Unknown typography mark");
    });
    yield [text.slice(start, end), wrappers];
    offset = end;
  }
  if (offset < text.length) yield [text.slice(offset), []];
};
