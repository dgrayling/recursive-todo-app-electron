import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  getState: () => ipcRenderer.invoke('get-state'),
  onStateUpdate: (callback: (state: any) => void) =>
    ipcRenderer.on('state-update', (_, state) => callback(state)),
  setState: (partial: any) => ipcRenderer.send('set-state', partial)
})
