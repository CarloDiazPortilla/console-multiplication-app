import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const getArgv = () => {
  return yargs(hideBin(process.argv))
    .option("b", {
      alias: "base",
      type: "number",
      demandOption: true,
      describe: "Multiplication base"
    })
    .option("l", {
      alias: "limit",
      type: "number",
      describe: "Multiplication table limit",
      default: 10,
    })
    .option("s", {
      alias: "show",
      type: "boolean",
      default: false,
      describe: "Shows the multiplication table"
    })
    .option("n", {
      alias: "name",
      type: "string",
      default: "multiplication-table.txt",
      describe: "File name"
    })
    .option("d", {
      alias: "outputDir",
      type: "string",
      default: "./outputs",
      describe: "File output directory"
    })
    .check((argv) => {
      if (argv.b <= 0) throw new Error("Multiplication base must be greater than 0");

      return true;
    })
    .parseSync();
} 