import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./line.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes);
  if (!source.endsWith("\n")) {
    throw new Error("line.txt must end with exactly one LF.");
  }

  const line = source.slice(0, -1);

  if (/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(line)) {
    throw new Error(
      "line.txt must be a single line without control, format, or line-separator characters; only its final LF is allowed.",
    );
  }

  if (line.trim().length === 0) {
    throw new Error("line.txt must contain text other than whitespace.");
  }

  const characterCount = [...line].length;

  if (characterCount > 140) {
    throw new Error(
      `line.txt contains ${characterCount} Unicode code points; the limit is 140.`,
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is empty; supply an existing directory.");
    }

    const outputInfo = statSync(outputDirectory, { throwIfNoEntry: false });

    if (outputInfo === undefined || !outputInfo.isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const destination = join(outputDirectory, "entry.txt");
    writeFileSync(destination, bytes, { mode: 0o644 });
    chmodSync(destination, 0o644);
  }

  process.stdout.write(bytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce entry: ${detail}\n`);
  process.exitCode = 1;
}
