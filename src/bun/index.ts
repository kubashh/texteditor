import { BrowserWindow, BrowserView, type RPCSchema } from "electrobun";

export type TextEditorBackendAPI = {
  bun: RPCSchema<{
    requests: {
      log: {
        params: any;
        response: void;
      };
      setTitle: {
        params: string;
        response: void;
      };
      readBytes: {
        params: string;
        response: Promise<Uint8Array>;
      };
      readText: {
        params: string;
        response: string;
      };
      readJson: {
        params: string;
        response: Promise<any>;
      };
    };
    messages: {};
  }>;
  webview: RPCSchema<{
    requests: {};
    messages: {};
  }>;
};

// Create RPC instance using BrowserView.defineRPC
const rpc = BrowserView.defineRPC<TextEditorBackendAPI>({
  maxRequestTime: 5000,
  handlers: {
    requests: {
      log: (arg) => {
        console.log(arg);
      },
      setTitle: (title) => {
        mainWindow.setTitle(title);
      },
      readBytes(path) {
        return Bun.file(path).bytes();
      },
      readText(path) {
        return Bun.file(path).text();
      },
      readJson(path) {
        return Bun.file(path).json();
      },
    },
    messages: {},
  },
});

// Create the main application window
const mainWindow = new BrowserWindow({
  title: `TextEditor`,
  url: `views://mainview/index.html`,
  frame: {
    width: 1200,
    height: 800,
    x: 200,
    y: 160,
  },
  styleMask: {
    // These are the current defaults
    // Borderless: false,
    // Titled: true,
    // Closable: true,
    // Miniaturizable: true,
    // Resizable: true,
    // UnifiedTitleAndToolbar: false,
    // FullScreen: false,
    // FullSizeContentView: false,
    // UtilityWindow: false,
    // DocModalWindow: false,
    // NonactivatingPanel: false,
    // HUDWindow: false,
  },
  rpc,
});

// Electrobun.events.on("resize", (event) => {
//   console.log(`EVENT!`);
//   if (event.data.type === "get-data") {
//     console.log(event.data.payload);
//   }
// });

// mainWindow.setTitle(`New`);

console.log(`\n\nApp Running...`);
