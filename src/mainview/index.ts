import { Electroview } from "electrobun/view";
import type { TextEditorBackendAPI } from "../bun";

const rpc = Electroview.defineRPC<TextEditorBackendAPI>({
  maxRequestTime: 5000,
  handlers: {
    requests: {},
    messages: {},
  },
});

const electrobun = new Electroview({ rpc });

const backend = electrobun.rpc!.request;

const fileNameElement = document.getElementsByClassName(`file-name-basic`)[0]!;
const textArea = document.getElementById(`textarea`)!;

fileNameElement.textContent = `New file!!!`;

function openFile(path: string) {
  const fileName = path.split(`/`).at(-1)!; // Always get string even if path is empty
  const fileText = backend.readText(path);
  backend.log(fileName);
  fileText.then((text) => {
    backend.setTitle(fileName + ` - TextEditor`);
    backend.log(text);
    fileNameElement.textContent = fileName;
    textArea.textContent = text;
  });
}

openFile(`/home/jakub/update.sh`);
