// Real-Life Patch Notes: The Comedy Changelog
// Entry program for make.fun bounty
// u-0xb3e689-real-life-patch-notes-the-comedy-changelog-c5844c1d
//
// The entry is a single patch-note line for a bug in human biology,
// written in the terse register of a real release note. The program
// emits that line to /output/entry.txt so the sealed scorer can read it.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// The line itself: a shipped-fix note about the bladder's badly timed
// low-battery alert. Version number first, dry engineering tone, one
// specific bodily bug everyone recognises on first read.
const PATCH_NOTE =
  "v4.0.2: fixed a bug where the bladder's low-battery alert only fired after the user had already left the house.";

// Gate limits from competition.yaml: entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function countCodePoints(text: string): number {
  return [...text].length;
}

function hasControlChar(text: string): boolean {
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 && ch !== "\t") return true;
    if (code === 0x7f) return true;
  }
  return false;
}

function validate(note: string): void {
  const length = countCodePoints(note);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `patch note is ${length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (note.trim().length === 0) {
    throw new Error("patch note must not be only white space");
  }
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("patch note must be a single line");
  }
  if (hasControlChar(note)) {
    throw new Error("patch note contains a control character");
  }
  if (!/^v\d+\.\d+\.\d+:/.test(note)) {
    throw new Error("patch note must open with a version number like v4.0.2:");
  }
  if (!note.includes("fixed a bug where")) {
    throw new Error("patch note must state a fix in release-note register");
  }
  if (!note.endsWith(".")) {
    throw new Error("patch note must end with a full stop");
  }
}

function main(): void {
  validate(PATCH_NOTE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", PATCH_NOTE, "utf8");
  // Round-trip check: what the scorer reads must be exactly the line,
  // same characters and same bytes.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== PATCH_NOTE) {
    throw new Error("entry.txt does not match the patch note");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(PATCH_NOTE, "utf8")) {
    throw new Error("entry.txt byte length does not match the patch note");
  }
  console.log(
    `wrote ${countCodePoints(written)}-character, ${Buffer.byteLength(written, "utf8")}-byte patch note`,
  );
}

main();
