import type { IBrowserWindow } from "happy-dom";

declare global {
  interface Window {
    happyDOM: IBrowserWindow["happyDOM"];
  }
}

export {};
