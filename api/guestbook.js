import { guestbook } from "../lib/guestbook.js";
import * as store from "../lib/blob-store.js";

export default { fetch: guestbook(store) };
