// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/

import path from "path";
import { useCallback, useMemo } from "react";

import {
  IDataSourceFactory,
  usePlayerSelection,
} from "@foxglove/studio-base/context/PlayerSelectionContext";
import showOpenFilePicker from "@foxglove/studio-base/util/showOpenFilePicker";

export function useOpenFile(sources: readonly IDataSourceFactory[]): () => Promise<void> {
  const { selectSource } = usePlayerSelection();

  const allExtensions = useMemo(() => {
    return sources.reduce<string[]>((all, source) => {
      if (!source.supportedFileTypes) {
        return all;
      }

      return [...all, ...source.supportedFileTypes];
    }, []);
  }, [sources]);

  return useCallback(async () => {
    // Try File System Access API first, fallback to traditional file input
    if (typeof window.showOpenFilePicker === "function") {
      try {
        const [fileHandle] = await showOpenFilePicker({
          types: [
            {
              description: allExtensions.join(", "),
              accept: { "application/octet-stream": allExtensions },
            },
          ],
        });
        if (!fileHandle) {
          return;
        }

        const file = await fileHandle.getFile();
        // Find the first _file_ source which can load our extension
        const matchingSources = sources.filter((source) => {
          // Only consider _file_ type sources that have a list of supported file types
          if (!source.supportedFileTypes || source.type !== "file") {
            return false;
          }

          const extension = path.extname(file.name);
          return source.supportedFileTypes.includes(extension);
        });

        if (matchingSources.length > 1) {
          throw new Error(`Multiple source matched ${file.name}. This is not supported.`);
        }

        const foundSource = matchingSources[0];
        if (!foundSource) {
          throw new Error(`Cannot find source to handle ${file.name}`);
        }

        selectSource(foundSource.id, { type: "file", handle: fileHandle });
        return;
      } catch (err) {
        // If it's not an AbortError (user cancelled), fall through to fallback
        if (err.name === "AbortError") {
          return;
        }
        // Fall through to traditional file input fallback
      }
    }

    // Fallback: Use traditional file input
    const input = document.createElement("input");
    input.type = "file";
    input.accept = allExtensions.join(",");
    input.style.display = "none";
    document.body.appendChild(input);

    const filePromise = new Promise<File | null>((resolve) => {
      input.onchange = () => {
        const file = input.files?.[0] ?? null;
        document.body.removeChild(input);
        resolve(file);
      };
      input.oncancel = () => {
        document.body.removeChild(input);
        resolve(null);
      };
    });

    input.click();

    const file = await filePromise;
    if (!file) {
      return;
    }

    // Find the first _file_ source which can load our extension
    const matchingSources = sources.filter((source) => {
      // Only consider _file_ type sources that have a list of supported file types
      if (!source.supportedFileTypes || source.type !== "file") {
        return false;
      }

      const extension = path.extname(file.name);
      return source.supportedFileTypes.includes(extension);
    });

    if (matchingSources.length > 1) {
      throw new Error(`Multiple source matched ${file.name}. This is not supported.`);
    }

    const foundSource = matchingSources[0];
    if (!foundSource) {
      throw new Error(`Cannot find source to handle ${file.name}`);
    }

    selectSource(foundSource.id, { type: "file", files: [file] });
  }, [allExtensions, selectSource, sources]);
}
