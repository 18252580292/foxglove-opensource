// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/
//
// Lightweight types shared with the desktop application. The runtime
// implementation of the native app menu lives in the desktop package.

export type NativeAppMenuEvent =
  | "open-help-general"
  | "open-help-about"
  | "open-help-docs"
  | "open-help-slack"
  | "open-demo"
  | "open"
  | "open-file"
  | "open-connection";

export interface INativeAppMenu {
  on(name: NativeAppMenuEvent, listener: () => void): unknown;
}
