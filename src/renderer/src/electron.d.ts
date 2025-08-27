import { IpcRenderer } from 'electron'

// Extend the Window interface to include our API
declare global {
  interface Window {
    electron: {
      ipcRenderer: IpcRenderer
    }
    api: {
      addTask: (task: string) => Promise<string[]>
      onTasksUpdated: (callback: (tasks: string[]) => void) => () => void
    }
  }
}

// This export is needed for TypeScript to treat this file as a module
export {}
