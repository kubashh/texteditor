import { backend, settings, textArea } from "./lib/consts";
import { openFile } from "./lib/util";

await run();

async function run() {
  if (settings.lastOpened.file) {
    openFile(settings.lastOpened.file);
  }
  openFile(`/home/jakub/update.sh`);

  textArea.onchange = () => {};

  backend.log(settings);

  // TODO: save/load/autoSave settings
  // TODO: open last opened file
  // TODO: open folder
  // TODO: switch between many files
}
