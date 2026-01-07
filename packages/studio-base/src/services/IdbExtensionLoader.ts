// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/
//
// Minimal compatibility shim for older desktop builds that expect an
// `IdbExtensionLoader` class from `@foxglove/studio-base`. This implementation
// currently does not persist extensions and is intended only to satisfy types.

import type { ExtensionLoader } from "./ExtensionLoader";
import type { ExtensionInfo, ExtensionNamespace } from "../types/Extensions";

export class IdbExtensionLoader implements ExtensionLoader {
  public readonly namespace: ExtensionNamespace;

  public constructor(namespace: ExtensionNamespace) {
    this.namespace = namespace;
  }

  public async getExtensions(): Promise<ExtensionInfo[]> {
    // No-op implementation; desktop extension loading is not supported in
    // this fork by default.
    return [];
  }

  public async loadExtension(_id: string): Promise<string> {
    throw new Error("IdbExtensionLoader.loadExtension is not implemented in this build.");
  }

  public async installExtension(_foxeFileData: Uint8Array): Promise<ExtensionInfo> {
    throw new Error("IdbExtensionLoader.installExtension is not implemented in this build.");
  }

  public async uninstallExtension(_id: string): Promise<void> {
    // Best-effort no-op
  }
}
