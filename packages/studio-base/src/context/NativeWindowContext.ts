// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/
//
// Lightweight types shared with the desktop application. The runtime
// implementation of the native window lives in the desktop package.

export type NativeWindowEvent =
  | "enter-full-screen"
  | "leave-full-screen"
  | "maximize"
  | "unmaximize";

export interface INativeWindow {
  setRepresentedFilename(path: string | undefined): Promise<void>;
  on(name: NativeWindowEvent, listener: () => void): void;
  isMaximized(): boolean;
  minimize(): void;
  maximize(): void;
  unmaximize(): void;
  close(): void;
  reload(): void;
}
