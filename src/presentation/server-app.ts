import { CreateTable } from "../domain/use-cases/create-table.use-case";
import { SaveFile } from "../domain/use-cases/save-file.use-case";

interface RunOptions {
  base: number;
  limit: number;
  showTable: boolean;
  fileName: string;
  outputDirPath: string;
}

export class ServerApp {

  static async run({ base, limit, showTable, fileName, outputDirPath }: RunOptions) {
    console.log("Server running...")
    const table = new CreateTable().execute({ base, limit });
    const isSuccesfullySaved = new SaveFile().execute({
      fileContent: table,
      fileName,
      outputDirPath
    })
    if (!isSuccesfullySaved) {
      console.error("File not created!");
      return;
    }
    console.log("File created!");
    if (showTable) console.log(table);

  }
}