import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { emptyBook } from "./guestbook.js";

// Keep preview builds separate from the live signatures.
const path = process.env.VERCEL_ENV === "preview" ? "preview/guestbook.json" : "guestbook.json";

export async function read() {
  const result = await get(path, { access: "private", useCache: false });
  if (!result) return { book: emptyBook(), version: null };
  if (!result.blob.etag) throw new Error("Missing guestbook version");
  return { book: await new Response(result.stream).json(), version: result.blob.etag };
}

export async function write(book, version) {
  try {
    await put(path, JSON.stringify(book), {
      access: "private", contentType: "application/json", addRandomSuffix: false,
      ...(version === null ? { allowOverwrite: false } : { ifMatch: version })
    });
    return true;
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) return false;
    // A create-only PUT may report a generic conflict when the file already exists.
    if (version === null && (await read()).version !== null) return false;
    throw error;
  }
}
