export class Logger {
  private static logs: string[] = [];

  public static log(message: string): void {
    console.log(message);
    this.logs.push(message);
  }

  public static clear(): void {
    this.logs = [];
  }

  public static getLogs(): string[] {
    return [...this.logs];
  }
}