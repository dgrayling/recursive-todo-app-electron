import React, { useCallback, useEffect, useRef, useState } from 'react'

function App(): React.JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null)
  const [tasks, setTasks] = useState<string[]>([])

  // Load initial tasks and set up listener for task updates
  useEffect(() => {
    // Set up the task update listener
    const removeListener = (window as any).api?.onTasksUpdated?.((updatedTasks: string[]) => {
      setTasks(updatedTasks)
    })

    // Clean up the listener when component unmounts
    return () => {
      if (removeListener && typeof removeListener === 'function') {
        removeListener()
      }
    }
  }, [])

  const addTask = useCallback(async (value: string): Promise<void> => {
    try {
      await (window as any).api?.addTask?.(value)
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    const value = inputRef.current?.value
    if (value) {
      addTask(value)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  return (
    <div className="app-container">
      <div className="input-container">
        <form className="input-box" onSubmit={handleSubmit}>
          <input
            type="text"
            ref={inputRef}
            placeholder="Type something..."
            className="styled-input"
          />
        </form>
      </div>
      {tasks.length > 0 && (
        <div className="tasks-list">
          <h3>Tasks:</h3>
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        </div>
      )}
      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 100vh;
          min-width: 100vw;
          background: #f5f7fa;
          padding: 20px;
          padding-top: 40px;
        }
        .input-container {
          position: fixed;
          top: 40px;
          width: 100%;
          max-width: 500px;
          background: #f5f7fa;
          padding: 20px 0;
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          max-width: 500px;
        }
        .tasks-list {
          margin-top: 120px;
          width: 100%;
          max-width: 500px;
        }
        .tasks-list ul {
          list-style: none;
          padding: 0;
          margin: 10px 0 0;
        }
        .tasks-list li {
          padding: 8px 12px;
          background: white;
          margin-bottom: 5px;
          border-radius: 4px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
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
