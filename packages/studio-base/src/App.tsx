// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/
//
// Compatibility wrapper for older desktop code that expects an `App` component
// taking a large props object. Newer Studio uses `SharedRoot` + `StudioApp`,
// so we just adapt the old props into the new entry points.

import type { IAppConfiguration } from "@foxglove/studio-base/context/AppConfigurationContext";
import type { IDataSourceFactory } from "@foxglove/studio-base/context/PlayerSelectionContext";

import type { AppBarProps } from "./components/AppBar";
import type { CustomWindowControlsProps } from "./components/AppBar/CustomWindowControls";
import { SharedRoot } from "./SharedRoot";
import { StudioApp } from "./StudioApp";

export type AppProps = {
  deepLinks: readonly string[];
  dataSources: readonly IDataSourceFactory[];
  appConfiguration: IAppConfiguration;

  // These desktop-only props are currently ignored by the new web entrypoint,
  // but we keep them in the type surface so older desktop code compiles.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extensionLoaders?: readonly any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nativeAppMenu?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nativeWindow?: any;

  enableGlobalCss?: boolean;
  appBarLeftInset?: number;
  extraProviders?: readonly JSX.Element[];
  onAppBarDoubleClick?: () => void;
  showCustomWindowControls?: boolean;
  isMaximized?: boolean;
  onMinimizeWindow?: () => void;
  onMaximizeWindow?: () => void;
  onUnmaximizeWindow?: () => void;
  onCloseWindow?: () => void;
  AppBarComponent?: (props: AppBarProps) => JSX.Element;
};

export function App(props: AppProps): JSX.Element {
  const {
    deepLinks,
    dataSources,
    appConfiguration,
    enableGlobalCss,
    appBarLeftInset,
    onAppBarDoubleClick,
    extraProviders,
    showCustomWindowControls,
    isMaximized,
    onMinimizeWindow,
    onMaximizeWindow,
    onUnmaximizeWindow,
    onCloseWindow,
    AppBarComponent,
  } = props;

  const customWindowControlProps: CustomWindowControlsProps | undefined = {
    showCustomWindowControls,
    isMaximized,
    // Desktop controls are only relevant to the desktop build; zoom factor
    // is left undefined here.
    initialZoomFactor: undefined,
    onMinimizeWindow,
    onMaximizeWindow,
    onUnmaximizeWindow,
    onCloseWindow,
  };

  return (
    <SharedRoot
      deepLinks={deepLinks}
      appConfiguration={appConfiguration}
      dataSources={dataSources}
      enableGlobalCss={enableGlobalCss}
      appBarLeftInset={appBarLeftInset}
      onAppBarDoubleClick={onAppBarDoubleClick}
      AppBarComponent={AppBarComponent}
      customWindowControlProps={customWindowControlProps}
      extraProviders={extraProviders}
      // Old desktop props such as `extensionLoaders`, `nativeAppMenu`, and
      // `nativeWindow` are intentionally ignored in this compatibility layer.
    >
      <StudioApp />
    </SharedRoot>
  );
}
