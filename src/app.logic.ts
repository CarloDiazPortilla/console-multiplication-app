
import fs from "fs"
import { getArgv } from "./config/plugin/yargs.plugin";

const outputDirectoryPath = "./outputs"
const argv = getArgv();

if (!fs.existsSync(outputDirectoryPath)) fs.mkdirSync(outputDirectoryPath, { recursive: true });

const { b: base, l: limit, s: show } = argv;

const header = `============================\n\n    Tabla del ${base}\n\n============================\n`;

let result = ""
for (let i = 1; i <= limit; i++) {
  result += `${base} x ${i} = ${base * i}\n`;
}

const output = header + result

fs.writeFileSync(`${outputDirectoryPath}/table-${base}.txt`, output);

if (show) console.log(output)