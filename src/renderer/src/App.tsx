import React, { useCallback, useEffect, useState } from 'react'
import { TaskInput } from './components/TaskInput'
import { TaskList } from './components/TaskList'
const api = (globalThis.window as any).api

function App(): React.JSX.Element {
  const [tasks, setTasks] = useState<string[]>([])

  // Load initial tasks and set up listener for task updates
  useEffect(() => {
    // Set up the task update listener
    const removeListener = api?.onTasksUpdated?.((updatedTasks: string[]) => {
      setTasks(updatedTasks)
    })

    // Clean up the listener when the component unmounts
    return () => {
      if (removeListener) removeListener()
    }
  }, [])

  const addTask = useCallback(async (value: string): Promise<void> => {
    try {
      await api?.addTask?.(value)
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  }, [])

  return (
    <div className="app-container">
      <TaskInput onAddTask={addTask} />
      <TaskList tasks={tasks} />
      <style>{`
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
            Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .app-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 100vh;
          min-width: 100vw;
          background: #f5f7fa;
          padding: 20px;
          padding-top: 40px;
          box-sizing: border-box;
        }
        .input-box {
          position: relative;
          flex: 1;
        }
        .styled-input {
          width: 100%;
          padding: 16px 20px;
          font-size: 16px;
          color: #333;
          background: white;
          border: 2px solid #e1e5eb;
          border-radius: 12px;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }
        .styled-input:focus {
          border-color: #4a6cf7;
          box-shadow: 0 0 0 3px rgba(74, 108, 247, 0.1);
        }
        .input-highlight {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: #4a6cf7;
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  )
}

export default App
