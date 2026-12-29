import assert from "node:assert/strict";
import { test } from "node:test";
import { composeMessage, whatsappUrl } from "../src/lib/whatsapp.ts";

test("a message without details still makes sense", () => {
  assert.equal(composeMessage(), "Hi Tango Divers! I would like to ask about diving in Tangalle.\n(from tangodivers.com)");
});

test("a full message lists every detail once", () => {
  assert.equal(
    composeMessage({
      topic: "Reef Explorer",
      name: " Ana ",
      date: "2027-01-14",
      people: "2",
      experience: "never dived",
      flightDate: "2027-01-17",
    }),
    [
      "Hi Tango Divers! I'm Ana. I would like to ask about Reef Explorer.",
      "Date: 14 January 2027",
      "People: 2",
      "Experience: never dived",
      "Flying on: 17 January 2027",
      "(from tangodivers.com)",
    ].join("\n"),
  );
});

test("the link keeps line breaks and symbols", () => {
  const message = "Rock & coral?\nPeople: 2 + 1";
  const url = new URL(whatsappUrl("94726534934", message));
  assert.equal(url.pathname, "/94726534934");
  assert.equal(url.searchParams.get("text"), message);
  assert.ok(!url.href.includes("+"));
});
