import { appendFileSync, writeFileSync } from "node:fs";

export class Logger {
  private readonly lines: string[] = [];

  log(message: string): void {
    this.lines.push(message);
    console.log(message);
  }

  logEmptyLine(): void {
    this.log("");
  }

  getLines(): readonly string[] {
    return this.lines;
  }

  writeToFile(path: string, append = false): void {
    const content = this.lines.join("\n");
    if (append) {
      appendFileSync(path, content + "\n", "utf-8");
    } else {
      writeFileSync(path, content, "utf-8");
    }
  }

  clear(): void {
    this.lines.length = 0;
  }
}
