import fs from "fs";
import path from "path";
import { ensureDirectoryExists } from "./ensure-directory";

type WriteFileOptions = {
  overwrite?: boolean;
};

export class FileSystem {
  exists(targetPath: string): boolean {
    return fs.existsSync(targetPath);
  }

  ensureDirectory(directoryPath: string): void {
    ensureDirectoryExists(directoryPath);
  }

  writeFile(filePath: string, content: string, options: WriteFileOptions = {}): void {
    const { overwrite = true } = options;

    ensureDirectoryExists(path.dirname(filePath));

    if (!overwrite && fs.existsSync(filePath)) {
      throw new Error(`El archivo ya existe: ${filePath}`);
    }

    fs.writeFileSync(filePath, content, "utf8");
  }

  readFile(filePath: string): string {
    return fs.readFileSync(filePath, "utf8");
  }

  isDirectoryEmpty(directoryPath: string): boolean {
    if (!fs.existsSync(directoryPath)) {
      return true;
    }

    return fs.readdirSync(directoryPath).length === 0;
  }
}
