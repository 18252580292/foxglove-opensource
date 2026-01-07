// This Source Code Form is subject to the terms of the Mozilla Public
// License, v2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/
//
// Compatibility stub for older desktop builds. This data source is not
// implemented in this fork; it exists only to satisfy imports.

import type {
  IDataSourceFactory,
  DataSourceFactoryInitializeArgs,
} from "@foxglove/studio-base/context/PlayerSelectionContext";
import type { Player } from "@foxglove/studio-base/players/types";

class VelodyneDataSourceFactory implements IDataSourceFactory {
  public id = "velodyne";
  public type: IDataSourceFactory["type"] = "connection";
  public displayName = "Velodyne (unsupported)";
  public iconName: IDataSourceFactory["iconName"] = "Flow";
  public disabledReason = "VelodyneDataSourceFactory is not supported in this build.";

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public initialize(_args: DataSourceFactoryInitializeArgs): Player | undefined {
    return undefined;
  }
}

export default VelodyneDataSourceFactory;
