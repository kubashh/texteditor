import { Electroview } from "electrobun/view";
import type { TextEditorBackendAPI } from "../../bun";

const rpc = Electroview.defineRPC<TextEditorBackendAPI>({
  maxRequestTime: 5000,
  handlers: {
    requests: {},
    messages: {},
  },
});

const electrobun = new Electroview({ rpc });

export const backend = electrobun.rpc!.request;

// Consts
export const textEditor = {
  current: {
    path: ``,
    name: ``,
    text: ``,
  } as TEFile,
  files: [] as TEFile[],
};

export const settings = await backend.readSettings();

// Html elements
export const fileNameElement = document.getElementsByClassName(`file-name-basic`)[0]!;
export const textArea = document.getElementById(`textarea`)!;
