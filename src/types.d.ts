// Both

declare type TESettings = {
  lastOpened: {
    dir: string;
    file: string;
    files: string[];
  };
};

// Frontend

type TEFile = {
  path: string;
  name: string;
  text: string;
};
