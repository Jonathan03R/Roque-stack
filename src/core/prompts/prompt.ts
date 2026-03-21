import { createInterface, Interface } from "readline/promises";
import { stdin as input, stdout as output } from "process";

export class PromptSession {
  private readonly rl: Interface;

  constructor() {
    this.rl = createInterface({ input, output, terminal: false });
  }

  async askText(question: string, defaultValue?: string): Promise<string> {
    const suffix = defaultValue ? ` (${defaultValue})` : "";
    const answer = (await this.rl.question(`${question}${suffix}: `)).trim();

    if (!answer && defaultValue) {
      return defaultValue;
    }

    if (!answer) {
      throw new Error("Debes ingresar un valor.");
    }

    return answer;
  }

  async askYesNo(question: string, defaultValue = true): Promise<boolean> {
    const hint = defaultValue ? "Y/n" : "y/N";
    const answer = (await this.rl.question(`${question} (${hint}): `)).trim().toLowerCase();

    if (!answer) {
      return defaultValue;
    }

    return answer === "y" || answer === "yes" || answer === "s" || answer === "si";
  }

  close(): void {
    this.rl.close();
  }
}
