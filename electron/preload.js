// Preload — exposes a tiny, safe surface to the renderer via contextBridge.
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("flowwise", {
  isDesktop: true,
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
});
