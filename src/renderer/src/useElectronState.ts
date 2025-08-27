import { useEffect, useState } from 'react'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const electronAPI = (window as unknown as any).electronAPI

interface Subtask {
  id: string
  text: string
}

interface Task {
  id: string
  text: string
  subtasks: Subtask[]
}

interface State {
  tasks: Task[]
  [key: string]: unknown
}

type UpdateStateFunction = (partial: Partial<State>) => void

export function useElectronState(): [State, UpdateStateFunction] {
  const [state, setState] = useState<State>({ tasks: [] })

  useEffect(() => {
    // Get initial state
    electronAPI.getState().then(setState)

    // Listen for state updates
    electronAPI.onStateUpdate((s) => {
      setState(s)
    })
  }, [])

  const updateState: UpdateStateFunction = (partial) => {
    electronAPI.setState(partial)
  }

  return [state, updateState]
}
