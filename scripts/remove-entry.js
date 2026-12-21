// For a signed-in site owner. No moderation endpoint is exposed to visitors.
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { read, write } from "../lib/blob-store.js";

const id = Number(process.argv[2]);
if (!Number.isSafeInteger(id) || id < 1) throw new Error("Enter the signature number to remove.");
const { book, version } = await read();
const index = book.entries.findIndex(entry => entry.id === id);
if (index < 0) throw new Error("Signature not found.");

console.log(book.entries[index]);
const cli = createInterface({ input: stdin, output: stdout });
try {
  if (await cli.question("Remove this signature? Type its number again to confirm: ") === String(id)) {
    book.entries.splice(index, 1);
    if (!await write(book, version)) throw new Error("The book changed. Please review and try again.");
    console.log("Removed signature #" + id);
  }
} finally {
  cli.close();
}
