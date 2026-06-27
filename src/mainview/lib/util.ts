import { backend, fileNameElement, textArea, textEditor } from "./consts";

export async function openFile(path: string) {
  const newFile = {
    path: path,
    name: path.split(`/`).at(-1)!, // Always get string even if path is empty
    text: await backend.readText(path),
  };

  backend.setTitle(newFile.name + ` - TextEditor`);
  fileNameElement.textContent = newFile.name;
  textArea.textContent = newFile.text;

  textEditor.current = newFile;
}
