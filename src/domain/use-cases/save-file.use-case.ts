import fs from "fs"

export interface SaveFileUseCase {
  execute: (options: SaveFileOptions) => boolean;
}

export interface SaveFileOptions {
  fileContent: string;
  outputDirPath?: string;
  fileName?: string;
}

export class SaveFile implements SaveFileUseCase {
  constructor() {
    // storage repository DI
  }
  execute({ fileContent, fileName = "file.txt", outputDirPath = "./outputs" }: SaveFileOptions): boolean {
    try {
      const path = `${outputDirPath}/${fileName}`
      if (!fs.existsSync(outputDirPath)) fs.mkdirSync(outputDirPath, { recursive: true });

      fs.writeFileSync(path, fileContent);

      return true
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}