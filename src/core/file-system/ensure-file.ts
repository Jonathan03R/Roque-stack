import fs from 'fs';

export function ensureFile(filePath: string, content: string = ''): void {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
  }
}