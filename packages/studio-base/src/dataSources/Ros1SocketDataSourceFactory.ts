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

class Ros1SocketDataSourceFactory implements IDataSourceFactory {
  public id = "ros1-socket";
  public type: IDataSourceFactory["type"] = "connection";
  public displayName = "ROS 1 Socket (unsupported)";
  public iconName: IDataSourceFactory["iconName"] = "Flow";
  public disabledReason = "Ros1SocketDataSourceFactory is not supported in this build.";

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public initialize(_args: DataSourceFactoryInitializeArgs): Player | undefined {
    return undefined;
  }
}

export default Ros1SocketDataSourceFactory;
