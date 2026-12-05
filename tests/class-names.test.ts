import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return tsxFiles(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

describe("clases de CSS", () => {
  it("no pega un modificador al nombre de la clase", () => {
    const bad =
      /className=\{`[^`]*[A-Za-z0-9]\$\{[^}]*[:?] ["'](?! )[A-Za-z]/;
    const hits = tsxFiles("src").filter((file) => {
      const source = readFileSync(file, "utf8");
      return [...source.matchAll(/className=\{`[\s\S]*?`\}/g)].some((match) =>
        bad.test(match[0].replaceAll("\n", " ")),
      );
    });
    expect(hits).toEqual([]);
  });
});
