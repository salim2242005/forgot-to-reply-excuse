// Funniest One-Line Excuse for Forgetting to Reply
// One standalone sentence, at most 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I read it, wrote the perfect reply in my head, felt the satisfaction of sending it, " +
  "and my brain filed the whole thing under 'done' and closed the tab.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
