const { contextBridge, ipcRenderer } = require('electron');
console.log('[Preload] Loading...');
contextBridge.exposeInMainWorld('trangden', {
  submitHomework: () => {
    console.log('[Preload] submitHomework called');
    return ipcRenderer.invoke('submit-homework');
  },
  hideWindow: () => {
    console.log('[Preload] hideWindow called');
    return ipcRenderer.invoke('hide-window');
  },
});
console.log('[Preload] trangden API exposed');