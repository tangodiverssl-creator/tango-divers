// Stops a production build while any content record is still marked "confirmed": false.
import { globSync, readFileSync } from "node:fs";

const unconfirmedFiles = globSync("src/content/**/*.{json,md}").filter((file) =>
  /^\s*"?confirmed"?:\s*false/m.test(readFileSync(file, "utf8")),
);

if (unconfirmedFiles.length > 0) {
  console.error(
    `Not ready to launch. Check these files with Tango Divers, then set "confirmed" to true:\n${unconfirmedFiles.map((file) => `  ${file}`).join("\n")}`,
  );
  process.exit(1);
}
