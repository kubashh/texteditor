import { BrowserWindow, BrowserView, type RPCSchema } from "electrobun";

const settingsPath = `~/.config/TextEditor/settings.json`;

// Create RPC instance using BrowserView.defineRPC
const rpc = BrowserView.defineRPC<TextEditorBackendAPI>({
  maxRequestTime: 5000,
  handlers: {
    requests: {
      log: console.log,
      setTitle: (title) => {
        mainWindow.setTitle(title);
      },
      readText(path) {
        return Bun.file(path).text();
      },
      writeText([path, content]) {
        return Bun.write(path, content);
      },
      async readSettings() {
        const defaultSettings: TESettings = {
          lastOpened: {
            dir: ``,
            file: ``,
            files: [],
          },
        };

        const file = Bun.file(settingsPath);

        return (await file.exists()) ? Object.assign(await file.json(), defaultSettings) : defaultSettings;
      },
      saveSettings(settings) {
        return Bun.write(settingsPath, JSON.stringify(settings));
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

console.log(`\n\nApp Running with args: ${JSON.stringify(process.argv.slice(2))}...`);

// Types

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
      readText: {
        params: string;
        response: string;
      };
      writeText: {
        params: [string, string];
        response: number;
      };
      saveSettings: {
        params: TESettings;
        response: number;
      };
      readSettings: {
        params: undefined;
        response: TESettings;
      };
    };
    messages: {};
  }>;
  webview: RPCSchema<{
    requests: {};
    messages: {};
  }>;
};

type TESettings = {
  lastOpened: {
    dir: string;
    file: string;
    files: string[];
  };
};
