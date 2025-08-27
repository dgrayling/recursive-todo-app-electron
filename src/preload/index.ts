import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  // Task management
  addTask: (task: string): Promise<string[]> => ipcRenderer.invoke('addTask', task),
  onTasksUpdated: (callback: (tasks: string[]) => void): (() => void) => {
    const listener = (_event: IpcRendererEvent, tasks: string[]): void => callback(tasks)
    ipcRenderer.on('tasks-updated', listener)
    return (): void => {
      ipcRenderer.removeListener('tasks-updated', listener)
    }
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
