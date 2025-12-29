import { getArgv } from "./config/plugin/yargs.plugin"
import { ServerApp } from "./presentation/server-app";

(async () => {
  await main();
})()

async function main() {
  const argv = getArgv();
  const { b: base, l: limit, s: showTable, n: fileName, d: outputDirPath } = argv;
  ServerApp.run({ base, limit, showTable, fileName, outputDirPath });
}